import React, { FC, useEffect, useState } from "react";
import {
  getProfileImageFromCamera,
  getProfileImageFromGallery,
} from "../../../../../helpers/ProfilePicHelper/ProfilePicHelper";
import { View } from "react-native";
import WarningModal from "../../../organisms/WarningModal";
import { ProfilePictureType } from "../../../../../dataTypes";
import GalleryImageSectionList from "../GalleryImageSectionList";

interface Props {
  urls: ProfilePictureType[];
  setUrls: React.Dispatch<React.SetStateAction<ProfilePictureType[]>>;
  setNewUrls: React.Dispatch<React.SetStateAction<string[]>>;
  removedImages: string[];
  setRemovedImages: React.Dispatch<React.SetStateAction<string[]>>;
}

export interface EditImageType {
  base64: string;
  url: string | null;
  id: string | null;
}

const EditPhotos: FC<Props> = ({ urls, setUrls, setNewUrls,removedImages,setRemovedImages }) => {
  const [images, setImages] = useState<EditImageType[]>([]);

  const splitByLastDot = (input: string): [string, string] => {
    const lastDotIndex = input.lastIndexOf(".");

    if (lastDotIndex === -1) {
      return [input, ""];
    }

    const beforeDot = input.substring(0, lastDotIndex);
    const afterDot = input.substring(lastDotIndex + 1);

    return [beforeDot, afterDot];
  };

  async function urlToBase64(url: string): Promise<string> {
    // Fetch the image or file from the provided URL
    const response = await fetch(url);

    // Ensure the fetch was successful
    if (!response.ok) {
      throw new Error(`Failed to fetch resource: ${response.statusText}`);
    }

    // Convert the response to a Blob
    const blob = await response.blob();

    return new Promise<string>((resolve, reject) => {
      // Create a FileReader to read the Blob as a data URL (base64)
      const reader = new FileReader();

      reader.onloadend = () => {
        const base64data = reader.result as string;
        resolve(base64data);
      };

      reader.onerror = (error) => {
        reject(new Error(`Error converting to base64: ${error}`));
      };

      // Read the Blob as a data URL
      reader.readAsDataURL(blob);
    });
  }

  useEffect(() => {
    if (urls && urls?.length > 0) {
      let newImagesPromises = urls?.map(async (url) => {
        const result = splitByLastDot(url?.blobUrl);
        let _base64String = ""
       await urlToBase64(url?.blobUrl)
          .then((base64String) => {
            _base64String = base64String;
          })
          .catch((error) => {
            _base64String = ""
          });
        return {base64 :`data:${result[1]};base64,${_base64String}`, url:url?.blobUrl , id: url?.id};
      });

      Promise.all(newImagesPromises).then((resolvedImages) => {
        setImages(resolvedImages);
      });
    }
  }, [urls]);

  useEffect(()=>{
    if(images && images.length > 0){
      const newImages = images?.filter((image) => image?.id === null)
      setNewUrls(newImages?.map((image) => image?.base64));
    }
  },[images])

  const [permissionModalVisible, setPermissionModalVisible] =
    useState<boolean>(false);

  const hidePermissionModal = () => {
    setPermissionModalVisible(false);
  };

  const handleGetImageFromGallery = async () => {
    const imageAsset = await getProfileImageFromGallery();
    let newImages = [...images];
    if (imageAsset?.path) {
      newImages.push({base64 : `data:${imageAsset.mime};base64,${imageAsset.data}`,url:null,id: null});
    }
    setImages(newImages);
    hidePermissionModal();
  };

  const handleGetImageFromCamera = async () => {
    const imageAsset = await getProfileImageFromCamera();
    let newImages = [...images];
    if (imageAsset?.path) {
      newImages?.push({base64 :`data:${imageAsset.mime};base64,${imageAsset.data}`,url:null,id: null});
    }
    setImages(newImages);
    hidePermissionModal();
  };

  const removeImage = (index: number) => {
    let newImages = [...images];
    newImages?.splice(index, 1);
    if (images[index]?.id !== null) {
      setRemovedImages([...removedImages, images[index]?.id as string]);
    }
    setImages(newImages);
  };
  return (
    <View>
      <GalleryImageSectionList
        images={images}
        // urls={urls}
        onPressAddMore={() => {
          setPermissionModalVisible(true);
        }}
        onPressRemove={(index: number) => {
          removeImage(index);
        }}
      />

      <WarningModal
        visible={permissionModalVisible}
        hideModal={hidePermissionModal}
        onPressButton={handleGetImageFromCamera}
        skipTextValue="Choose from Gallery"
        onPressSkip={handleGetImageFromGallery}
        title={"Upload Profile Picture"}
        descriptionValue={
          "From where would you like to upload your profile picture?"
        }
        buttonTitle={"Take a Photo"}
        skipTextEnabled={true}
      />
    </View>
  );
};

export default EditPhotos;
