import {
  CreateProfileScreenProps,
  ScreenNames,
} from "../../../../../navigationTypes";
import { FC, useState } from "react";
import { Image, ImageBackground, ScrollView, Text, View } from "react-native";
import {
  getImageUrl,
  updateSignUp,
  uploadAndGetImageUrls,
  uploadProfilePicture,
  validateImage,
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
import { profilePercentage } from "../../../../../utils/profilePercentage";
import { useToast } from "react-native-toast-notifications";

const ProfilePictureUploadScreen: FC = () => {
  const toast = useToast();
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
  const [buttonLoading, setButtonLoading] = useState<boolean>(false);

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
    if (images && images.length > 0) {
      setButtonLoading(true);
      const maxImages = Math.min(images.length, 4); // Limit to 4 images
      for (let i = 0; i < maxImages; i++) {
        try {
          const res = await uploadAndGetImageUrls(images[i]);
          // if (res?.error) {
          if (res?.error) {
            console.log("Error", res.error);
            return;
          } else {
            if (res?.data) {
              const isValid = await validateImage(
                res?.data?.fullPath,
                res?.data?.path
              );
              if (isValid?.data) {
                continue;
              } else {
                toast.show(isValid?.error!, {
                  type: "danger",
                });
                return
              }
            }
          }
          //   continue;
          // }

          if (res?.data) {
            const result = await getImageUrl(res.data.path);
            const uploadRes = await uploadProfilePicture(result.publicUrl);
            if (uploadRes.error) {
              console.log("Error", uploadRes.error);
              continue;
            }
            // await updateProfilePercentage(1);
          }
        } catch (error) {
          console.log("Error uploading image:", error);
        }
      }

      await updateSignUp(Screens.ProfilePictureMainScreen);
      setButtonLoading(false);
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
    <ImageBackground
      source={require("../../../../../assets/splash_gradient.png")}
      style={container}
    >
      <View style={{ flexDirection: "column", gap: 10 }}>
        <ProfileProgressBarSection />
        <View style={headingWrapper}>
          <Text style={heading}>Looking good!</Text>
          <Text style={subHeading}>
            More photos lead to more connections. Add more photos now!
          </Text>
        </View>
      </View>

      <ScrollView
        style={addImageWrapper}
        contentContainerStyle={{
          paddingTop: "25%",
          flexGrow: 1,
        }}
      >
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
      </ScrollView>
      <View
        style={{
          // bottom: 0,
          // position: "absolute",
          width: "100%",
          alignSelf: "center",
        }}
      >
        <View>
          <View>
            <DButton
              title="Continue"
              onPress={onPressContinue}
              isPrimary
              isLoading={buttonLoading}
              isDisabled={buttonLoading}
            />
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
    </ImageBackground>
  );
};

export default ProfilePictureUploadScreen;
