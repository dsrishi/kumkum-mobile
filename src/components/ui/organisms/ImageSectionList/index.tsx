import { View } from "react-native";

import { FC, useState } from "react";
import ImageUploadSection from "../../molecules/ImageUploadSection";
import { ProfilePictureType } from "../../../../dataTypes";
import styles from "./styles";
import WarningModal from "../WarningModal";
import {
  getProfileImageFromCamera,
  getProfileImageFromGallery,
} from "../../../../helpers/ProfilePicHelper/ProfilePicHelper";
import { useGlobalContext } from "../../../../context/globalStore";
import {
  addOrUpdateProfilePicture,
  deleteProfilePictures,
  uploadAndGetImageUrls,
} from "../../../../services/ProfileServices/ProfileService";
import { useToast } from "react-native-toast-notifications";
import { profilePercentage } from "../../../../utils/profilePercentage";

interface Props {
  images: ProfilePictureType[];
}

export interface base64ImageType {
  base64: string;
  url: string | null;
  id: string | null;
}

const ImageSectionList: FC<Props> = ({ images }) => {
  const { setProfileData, profileData } = useGlobalContext();
  const [permissionModalVisible, setPermissionModalVisible] =
    useState<boolean>(false);
  const [action, setAction] = useState<"ADD" | "EDIT" | "DELETE">("ADD");
  const [gallery, setGallery] = useState<ProfilePictureType[]>(images);
  const [selectedIndex, setSelectedIndex] = useState<number>(0);
  const [loading, setLoading] = useState<{
    value: boolean;
    index: number;
  }>({
    value: false,
    index: -1,
  });
  const toast = useToast();
  const hidePermissionModal = () => {
    setPermissionModalVisible(false);
  };

  const handleGetImageFromGallery = async () => {
    try {
      const imageAsset = await getProfileImageFromGallery();
      if (imageAsset?.path) {
        const newImage = {
          base64: `data:image/png;base64,${imageAsset.data}`,
          url: null,
          id: null,
        };
        if (action === "ADD" || action === "EDIT") {
          await addOrUpdateImage(newImage);
        }

        if (action === "DELETE") {
          removeImage();
        }
      }
    } catch (error) {
      console.error("Error getting image from gallery:", error);
      toast.show("Failed to get image from gallery", { type: "danger" });
    } finally {
      hidePermissionModal();
    }
  };

  const handleGetImageFromCamera = async () => {
    try {
      const imageAsset = await getProfileImageFromCamera();
      if (imageAsset?.path) {
        const newImage = {
          base64: `data:${imageAsset.mime};base64,${imageAsset.data}`,
          url: null,
          id: null,
        };

        if (action === "ADD" || action === "EDIT") {
          await addOrUpdateImage(newImage);
        }

        if (action === "DELETE") {
          removeImage();
        }
      }
    } catch (error) {
      console.error("Error getting image from camera:", error);
      toast.show("Failed to get image from camera", { type: "danger" });
    } finally {
      hidePermissionModal();
    }
  };

  const addOrUpdateImage = async (base64: base64ImageType) => {
    try {
      setLoading({
        value: true,
        index: selectedIndex,
      });
      // Upload the image first
      const uploadResult = await uploadAndGetImageUrls(base64?.base64);

      if (!uploadResult?.success) {
        console.log("Error", uploadResult?.message);
        toast.show(uploadResult?.message as string, { type: "danger" });
        return;
      }

      // Add or update the profile picture reference
      const imageId = action === "EDIT" ? gallery[selectedIndex]?.id : null;
      const uploadRes = await addOrUpdateProfilePicture(
        imageId,
        uploadResult?.data?.publicUrl!
      );

      if (uploadRes?.error) {
        toast.show(uploadRes.error.message as string, { type: "danger" });
        return;
      }

      // Create new image object
      const newImage = {
        id: uploadRes?.data?.id,
        blobUrl: uploadRes?.data?.blobUrl,
      };

      // Update gallery based on action type
      const newGallery = [...gallery];
      if (action === "EDIT") {
        newGallery[selectedIndex] = newImage;
      } else {
        newGallery.push(newImage);
      }

      // Filter out null entries and update state
      const filteredGallery = newGallery.filter((image) => image !== null);
      setGallery(filteredGallery);
      setProfileData({
        ...profileData!,
        profilePictures: filteredGallery,
      });

      toast.show("Profile picture updated successfully", { type: "success" });
    } catch (error) {
      console.error("Error updating image:", error);
      toast.show("Failed to update profile picture", { type: "danger" });
    } finally {
      const percentage = await profilePercentage();
      setProfileData({
        ...profileData!,
        profilePercentage: percentage!,
      });
      setLoading({
        value: false,
        index: -1,
      });
    }
  };

  const removeImage = async () => {
    try {
      setLoading({
        value: true,
        index: selectedIndex,
      });

      const { error } = await deleteProfilePictures([
        gallery[selectedIndex]?.id!,
      ]);
      if (error) {
        toast.show(error.message as string, { type: "danger" });
        return;
      }

      const newGallery = [...gallery];
      newGallery.splice(selectedIndex, 1);
      const filteredGallery = newGallery.filter((image) => image !== null);
      setGallery(filteredGallery);
      setProfileData({
        ...profileData!,
        profilePictures: filteredGallery,
      });

      toast.show("Profile picture removed successfully", { type: "success" });
    } catch (error) {
      console.error("Error removing image:", error);
      toast.show("Failed to remove profile picture", { type: "danger" });
    } finally {
      const percentage = await profilePercentage();
      setProfileData({
        ...profileData!,
        profilePercentage: percentage!,
      });

      setLoading({
        value: false,
        index: -1,
      });
    }
  };

  const onPressAddImage = (index: number) => {
    setAction("ADD");
    setSelectedIndex(index);
    setPermissionModalVisible(true);
  };

  const onPressEditImage = (index: number) => {
    setAction("EDIT");
    setSelectedIndex(index);
    setPermissionModalVisible(true);
  };

  const onPressRemoveImage = (index: number) => {
    setAction("DELETE");
    setSelectedIndex(index);
    setPermissionModalVisible(true);
  };

  const { imageRow } = styles();
  const renderImageSquares = () => {
    const imageSquares = Array(4)
      ?.fill(0)
      ?.map((_, index) => {
        const image = gallery[index] || null;
        return (
          <ImageUploadSection
            key={index}
            idx={index}
            image={image}
            onPressAddMore={() => onPressAddImage(index)}
            onPressEdit={() => onPressEditImage(index)}
            onPressRemove={() => onPressRemoveImage(index)}
            loading={loading}
          />
        );
      });

    return imageSquares;
  };

  return (
    <>
      <View style={{ justifyContent: "center", alignItems: "center" }}>
        <View style={imageRow}>{renderImageSquares().slice(0, 2)}</View>
        <View style={imageRow}>{renderImageSquares().slice(2, 4)}</View>
      </View>

      {permissionModalVisible && (
        <WarningModal
          visible={permissionModalVisible}
          hideModal={hidePermissionModal}
          onPressButton={() =>
            action === "DELETE" ? removeImage() : handleGetImageFromCamera()
          }
          skipTextValue={action === "DELETE" ? "" : "Choose from Gallery"}
          onPressSkip={handleGetImageFromGallery}
          title={
            action === "DELETE"
              ? "Remove Profile Picture"
              : "Upload Profile Picture"
          }
          descriptionValue={
            action === "DELETE"
              ? "Are you sure you want to remove this profile picture?"
              : "From where would you like to upload your profile picture?"
          }
          buttonTitle={action === "DELETE" ? "Remove" : "Take a Photo"}
          skipTextEnabled={true}
        />
      )}
    </>
  );
};

export default ImageSectionList;
