import {
  CreateProfileScreenProps,
  ScreenNames,
} from "../../../../../navigationTypes";
import { FC, useState } from "react";
import { Image, Text, View } from "react-native";
import {
  getImageUrl,
  updateSignUp,
  uploadAndGetImageUrls,
  uploadProfilePicture,
} from "../../../../../services/ProfileServices/ProfileService";
import {
  getProfileImageFromCamera,
  getProfileImageFromGallery,
} from "../../../../../helpers/ProfilePicHelper/ProfilePicHelper";
import { useNavigation, useRoute } from "@react-navigation/native";

import DButton from "../../../../ui/atoms/DButton";
import GalleryImageSectionList from "../../../../ui/organisms/GalleryImageSectionList";
import ProfileProgressBarSection from "../../../../ui/molecules/ProfileProgressBarSection";
import WarningModal from "../../../../ui/organisms/WarningModal";
import styles from "./styles";
import { updateProfilePercentage } from "../../../../../helpers/Utils/Utils";
import { Screens } from "../../../../../dataTypes";

const ProfilePictureUploadScreen: FC = () => {
  const navigation =
    useNavigation<
      CreateProfileScreenProps<ScreenNames.ProfilePictureUploadScreen>["navigation"]
    >();

  const route =
    useRoute<
      CreateProfileScreenProps<ScreenNames.ProfilePictureUploadScreen>["route"]
    >();

  const { imageUri, imageName, imageType, imageData } = route.params as {
    imageUri: string | undefined;
    imageName: string | undefined;
    imageType: string | undefined;
    imageData: string | undefined | null;
  };

  const [images, setImages] = useState<string[]>([
    `data:${imageType};base64,${imageData}` || "",
  ]);

  const [permissionModalVisible, setPermissionModalVisible] =
    useState<boolean>(false);

  const hidePermissionModal = () => {
    setPermissionModalVisible(false);
  };

  const handleGetImageFromGallery = async () => {
    const imageAsset = await getProfileImageFromGallery();
    let newImages = [...images];
    if (imageAsset?.path) {
      newImages.push(`data:${imageAsset.mime};base64,${imageAsset.data}`);
    }
    setImages(newImages);
    hidePermissionModal();
  };

  const handleGetImageFromCamera = async () => {
    const imageAsset = await getProfileImageFromCamera();
    let newImages = [...images];
    if (imageAsset?.path) {
      newImages.push(`data:${imageAsset.mime};base64,${imageAsset.data}`);
    }
    setImages(newImages);
    hidePermissionModal();
  };

  const removeImage = (index: number) => {
    let newImages = [...images];
    newImages.splice(index, 1);
    setImages(newImages);
  };

  const onPressContinue = async () => {
    if (images) {
      images.map(async (image) => {
        await uploadAndGetImageUrls(image).then(async (res) => {
          if (res?.error) {
            console.log("Error", res?.error);
          } else {
            if (res?.data) {
              await getImageUrl(res?.data.path).then(async (result) => {
                await uploadProfilePicture(result.publicUrl).then((res) => {
                  if (res.error) {
                    console.log("Error", res.error);
                  }
                });
              });
            }
          }
        });
      });
      updateProfilePercentage(5);
      await updateSignUp(Screens.ProfilePictureMainScreen)
      navigation.navigate(ScreenNames.EducationScreen);
    }
  };

  const {
    container,
    gradientView,
    innerGradientView,
    topGradientView,
    headingWrapper,
    heading,
    subHeading,
    addImageWrapper,
    skipText,
  } = styles();
  return (
    <View style={container}>
      <View style={gradientView}>
        <Image
          style={innerGradientView}
          resizeMode="cover"
          source={require("../../../../../assets/splash_gradient.png")}
        />
      </View>
      <View style={topGradientView}>
        <View style={{ flex: 1 }}>
          <ProfileProgressBarSection />
        </View>
        <View style={headingWrapper}>
          <Text style={heading}>Looking good!</Text>
          <Text style={subHeading}>
            More photos lead to more connections. Add more photos now!
          </Text>
        </View>
        <View style={addImageWrapper}>
          <GalleryImageSectionList
            images={images}
            onPressAddMore={() => {
              setPermissionModalVisible(true);
            }}
            onPressRemove={(index: number) => {
              removeImage(index);
            }}
            isEditOption={false}
          />
        </View>
        <View
          style={{
            bottom: 0,
            position: "absolute",
            width: "100%",
            alignSelf: "center",
          }}
        >
          <View>
            <View>
              <DButton title="Continue" onPress={onPressContinue} isPrimary />
            </View>
          </View>
        </View>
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
    </View>
  );
};

export default ProfilePictureUploadScreen;
