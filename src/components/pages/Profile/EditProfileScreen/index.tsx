import {
  CreateProfileScreenProps,
  ScreenNames,
} from "../../../../navigationTypes";
import {
  Dimensions,
  Image,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { FC, useState } from "react";
import { MainProfileType, ProfilePictureType } from "../../../../dataTypes";
import { useNavigation, useRoute } from "@react-navigation/native";

import BasicInformationSection from "../../../ui/organisms/BasicInformationSection";
import { Colors } from "../../../../../globalStyles";
import ComingSoonModal from "../../../ui/organisms/ComingSoonModal";
import DeepDivesSection from "../../../ui/organisms/DeepDivesSection";
import IconF from "react-native-vector-icons/Feather";
import ProfilePreviewModal from "../../../ui/organisms/ProfilePreviewModal";
import { ProgressBar } from "react-native-paper";
import SparksSection from "../../../ui/organisms/SparksSection";
import styles from "./styles";

const EditProfileScreen: FC = () => {
  const navigation =
    useNavigation<
      CreateProfileScreenProps<ScreenNames.EditProfileScreen>["navigation"]
    >();

  const route =
    useRoute<
      CreateProfileScreenProps<ScreenNames.EditProfileScreen>["route"]
    >();

  const { profileData, uploadPictures } = route.params as {
    profileData: MainProfileType[];
    uploadPictures: ProfilePictureType[];
  };

  const [profilePreviewVisible, setProfilePreviewVisible] =
    useState<boolean>(false);

  const hideProfilePreviewModal = () => {
    setProfilePreviewVisible(false);
  };

  const showProfilePreviewModal = () => {
    setProfilePreviewVisible(true);
  };

  const goBack = () => {
    navigation.goBack();
  };

  const progress: number = 34;
  const progressBarWidth: number = Dimensions.get("window").width - 50;
  const progressPadding: number = (progressBarWidth / 100) * progress - 35;

  const images: ProfilePictureType[] = uploadPictures;

  const {
    container,
    gradientView,
    innerGradientView,
    topGradientView,
    headingWrapper,
    heading,
    navigationWrapper,
    navigationText,
    iconView,
    optionItemWrapper,
    optionText,
    headingContainer,
    subheading,
    progressText,
    progressBar,
    progressTextContainer,
    redDivider,
    whiteDivider,
  } = styles(progressBarWidth, progressPadding);
  return (
    <View style={container}>
      <View style={gradientView}>
        <Image
          style={innerGradientView}
          resizeMode="cover"
          source={require("../../../../assets/splash_gradient.png")}
        />
      </View>
      <View style={topGradientView}>
        <View style={headingContainer}>
          <View>
            <TouchableOpacity
              style={navigationWrapper}
              onPress={() => navigation.goBack()}
            >
              <IconF
                style={iconView}
                name={"chevron-left"}
                size={20}
                color={Colors.primary600}
              />
              <Text style={navigationText}>Back</Text>
            </TouchableOpacity>
          </View>
          <View>
            <TouchableOpacity
              style={optionItemWrapper}
              onPress={showProfilePreviewModal}
            >
              <IconF name="eye" size={20} color={Colors.primary600} />
              <Text style={optionText}>Preview</Text>
            </TouchableOpacity>
          </View>
        </View>
        <View style={headingWrapper}>
          <Text style={heading}>Edit Profile</Text>
          <Text style={subheading}>Profile Completion</Text>
          <View style={{ paddingTop: 20 }}>
            <ProgressBar
              progress={progress / 100}
              style={progressBar}
              fillStyle={{ borderRadius: 4 }}
              color={Colors.primary000}
            />
            <View style={progressTextContainer}>
              <Text style={progressText}>{progress}%</Text>
            </View>
          </View>
          <View style={redDivider}></View>
        </View>
        <View style={{ flex: 6 }}>
          <ScrollView showsVerticalScrollIndicator={false} style={{ flex: 1 }}>
            <BasicInformationSection images={images} />
            <View style={redDivider}></View>
            <DeepDivesSection />
            <View style={redDivider}></View>
            <SparksSection />
          </ScrollView>
        </View>
        <ProfilePreviewModal
          visible={profilePreviewVisible}
          hideModal={hideProfilePreviewModal}
          profileData={profileData}
          uploadPictures={uploadPictures}
        />
        <ComingSoonModal visible={true} onPressButton={goBack} />
      </View>
    </View>
  );
};

export default EditProfileScreen;
