import {
  CreateProfileScreenProps,
  ScreenNames,
} from "../../../../../navigationTypes";
import { FC, useState } from "react";
import { Image, Text, TouchableOpacity, View } from "react-native";
import {
  getProfileImageFromCamera,
  getProfileImageFromGallery,
} from "../../../../../helpers/ProfilePicHelper/ProfilePicHelper";

import { Colors } from "../../../../../../globalStyles";
import DButton from "../../../../ui/atoms/DButton";
import IconA from "react-native-vector-icons/AntDesign";
import ImageSectionList from "../../../../ui/organisms/ImageSectionList";
import ProfileProgressBarSection from "../../../../ui/molecules/ProfileProgressBarSection";
import WarningModal from "../../../../ui/organisms/WarningModal";
import styles from "./styles";
import { useNavigation } from "@react-navigation/native";

const ProfilePictureUploadScreen: FC = () => {
  const navigation =
    useNavigation<
      CreateProfileScreenProps<ScreenNames.ProfilePictureUploadScreen>["navigation"]
    >();

  const images: string[] = ["../../../../assets/profile_mock_image.jpg"];

  const [permissionModalVisible, setPermissionModalVisible] =
    useState<boolean>(false);

  const hidePermissionModal = () => {
    setPermissionModalVisible(false);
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
          <ImageSectionList
            images={images}
            onPressAddMore={() => {
              setPermissionModalVisible(true);
            }}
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
              <DButton
                title="Continue"
                onPress={() => {
                  navigation.navigate(ScreenNames.EducationScreen);
                }}
                isPrimary
              />
            </View>
          </View>
        </View>
        <WarningModal
          visible={permissionModalVisible}
          hideModal={hidePermissionModal}
          onPressButton={() => {
            getProfileImageFromCamera();
            hidePermissionModal();
            navigation.navigate(ScreenNames.ProfilePictureUploadScreen);
          }}
          skipTextValue="Choose from Gallery"
          onPressSkip={() => {
            getProfileImageFromGallery();
            hidePermissionModal();
            navigation.navigate(ScreenNames.ProfilePictureUploadScreen);
          }}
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
