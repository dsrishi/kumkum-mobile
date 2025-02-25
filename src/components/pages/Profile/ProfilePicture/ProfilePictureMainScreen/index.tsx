import {
  CreateProfileScreenProps,
  ScreenNames,
} from "../../../../../navigationTypes";
import { FC, useEffect, useState } from "react";
import {
  Image,
  ImageBackground,
  Platform,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import {
  getProfileImageFromCamera,
  getProfileImageFromGallery,
} from "../../../../../helpers/ProfilePicHelper/ProfilePicHelper";

import { Colors } from "../../../../../../globalStyles";
import IconA from "react-native-vector-icons/AntDesign";
import IconF from "react-native-vector-icons/Feather";
import ProfileProgressBarSection from "../../../../ui/molecules/ProfileProgressBarSection";
import WarningModal from "../../../../ui/organisms/WarningModal";
import styles from "./styles";
import { useNavigation } from "@react-navigation/native";
import {
  updateProfilePercentageValue,
  updateSignUp,
} from "../../../../../services/ProfileServices/ProfileService";
import { Screens } from "../../../../../dataTypes";

const ProfilePictureMainScreen: FC = () => {
  const navigation =
    useNavigation<
      CreateProfileScreenProps<ScreenNames.ProfilePictureMainScreen>["navigation"]
    >();

  const [warningModalVisible, setWarningModalVisible] =
    useState<boolean>(false);

  const [permissionModalVisible, setPermissionModalVisible] =
    useState<boolean>(false);

  const hideWarningModal = () => {
    setWarningModalVisible(false);
  };
  const hidePermissionModal = () => {
    setPermissionModalVisible(false);
  };

  const getImageFromCamera = async () => {
    hidePermissionModal();
    const imageAsset = await getProfileImageFromCamera();
    if (imageAsset?.path) {
      navigation.navigate(ScreenNames.ProfilePictureUploadScreen, {
        imageUri:
          Platform.OS === "android"
            ? imageAsset?.path
            : imageAsset?.path.replace("file://", ""),
        imageName: imageAsset?.filename,
        imageType: imageAsset?.mime,
        imageData: imageAsset?.data,
      });
    }
  };

  const getImageFromGallery = async () => {
    hidePermissionModal();
    const imageAsset = await getProfileImageFromGallery();
    if (imageAsset?.path) {
      navigation.navigate(ScreenNames.ProfilePictureUploadScreen, {
        imageUri:
          Platform.OS === "android"
            ? imageAsset?.path
            : imageAsset?.path.replace("file://", ""),
        imageName: imageAsset?.filename,
        imageType: imageAsset?.mime,
        imageData: imageAsset?.data,
      });
    }
  };

  const goBack = async () => {
    await updateSignUp(Screens.BirthDayScreen);
    await updateProfilePercentageValue(false, 5);
    navigation.goBack();
  };

  const {
    container,
    gradientView,
    innerGradientView,
    topGradientView,
    headingWrapper,
    heading,
    subHeading,
    navigationWrapper,
    navigationText,
    iconView,
    contentIconView,
    contentPointsWrapper,
    contentPoint,
    contentText,
    skipText,
    addImageIconView,
    addImageIconWrapper,
    addImageWrapper,
    addImageInnerWrapper,
  } = styles();
  return (
    <ImageBackground
      source={require("../../../../../assets/splash_gradient.png")}
      style={container}
    >
      <View style={{ flexDirection: "column", gap: 10 }}>
        <ProfileProgressBarSection />
        <TouchableOpacity style={navigationWrapper} onPress={goBack}>
          <IconF
            style={iconView}
            name={"chevron-left"}
            size={20}
            color={Colors.primary600}
          />
          <Text style={navigationText}>Back</Text>
        </TouchableOpacity>
        <View style={headingWrapper}>
          <Text style={heading}>Great job!</Text>
          <Text style={heading}>Set your profile picture.</Text>
          <Text style={subHeading}>Here are some quick tips:</Text>
        </View>
      </View>
      <ScrollView
        contentContainerStyle={{
          paddingTop: "5%",
          flexGrow: 1,
        }}
      >
        <View style={contentPointsWrapper}>
          <View style={contentPoint}>
            <IconF
              style={contentIconView}
              name={"check"}
              size={18}
              color={Colors.secondary000}
            />
            <Text style={contentText}>
              Profile pics help you Stand out, get seen & make genuine
              connections.
            </Text>
          </View>
          <View style={contentPoint}>
            <Text>🙅</Text>
            <Text style={contentText}>Avoid group shots.</Text>
          </View>
          <View style={contentPoint}>
            <Text>🦹</Text>
            <Text style={contentText}>Avoid sunglasses and face covers.</Text>
          </View>
        </View>
        <View style={addImageWrapper}>
          <TouchableOpacity
            style={addImageInnerWrapper}
            onPress={() => {
              setPermissionModalVisible(true);
            }}
          >
            <View style={addImageIconWrapper}>
              <IconA
                style={addImageIconView}
                name={"plus"}
                size={18}
                color={Colors.primary300}
              />
            </View>
          </TouchableOpacity>
        </View>
      </ScrollView>
      {/* <View
          style={{
            bottom: 0,
            position: "absolute",
            width: "100%",
            alignSelf: "center",
          }}
        >
          <View>
            <Text
              style={skipText}
              onPress={() => {
                setWarningModalVisible(true);
              }}
            >
              I'll do this later.
            </Text>
          </View>
        </View> */}
      <WarningModal
        visible={warningModalVisible}
        hideModal={hideWarningModal}
        onPressButton={() => {}}
        title={"Don't Miss Out!"}
        descriptionValue={"Profile picture gets you seen 6 times more."}
        buttonTitle={"Set profile Pic"}
        skipTextEnabled={true}
        skipTextValue={"I’ll do this later."}
      />
      <WarningModal
        visible={permissionModalVisible}
        hideModal={hidePermissionModal}
        onPressButton={getImageFromCamera}
        skipTextValue="Choose from Gallery"
        onPressSkip={getImageFromGallery}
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

export default ProfilePictureMainScreen;
