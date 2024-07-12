import {
  CreateProfileScreenProps,
  ScreenNames,
} from "../../../../navigationTypes";
import { Image, ScrollView, Text, View } from "react-native";
import React, { FC, useState } from "react";

import BottomNavigationBar from "../../../ui/molecules/BottomNavigationBar";
import { BottomNavigationScreens } from "../../../../constants";
import CircularProgressBar from "../../../ui/molecules/CircularProgressBar";
import { Colors } from "../../../../../globalStyles";
import IconI from "react-native-vector-icons/Ionicons";
import NotificationIcon from "../../../ui/molecules/NotificationIcon";
import ProfileDetailsSection from "../../../ui/molecules/ProfileDetailsSection";
import ProfileOptions from "../../../ui/molecules/ProfileOptions";
import ProfilePreviewModal from "../../../ui/organisms/ProfilePreviewModal";
import ProfileTaskSection from "../../../ui/molecules/ProfileTaskSection";
import styles from "./styles";
import { useNavigation } from "@react-navigation/native";

const MainProfileScreen: FC = () => {
  const navigation =
    useNavigation<
      CreateProfileScreenProps<ScreenNames.MainProfileScreen>["navigation"]
    >();

  const [profilePreviewVisible, setProfilePreviewVisible] =
    useState<boolean>(false);

  const hideProfilePreviewModal = () => {
    setProfilePreviewVisible(false);
  };

  const showProfilePreviewModal = () => {
    setProfilePreviewVisible(true);
  };

  const navigateToEditProfile = () => {
    navigation.navigate(ScreenNames.EditProfileScreen);
  };

  const {
    container,
    gradientView,
    innerGradientView,
    topGradientView,
    profileImageSection,
    profileNameText,
    profileDetailsSection,
    warningTextView,
    warningText,
  } = styles();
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
        <View
          style={{
            top: 0,
            position: "absolute",
            width: "100%",
            flexDirection: "row",
            justifyContent: "flex-end",
          }}
        >
          <NotificationIcon newNotifications />
        </View>
        <View style={profileImageSection}>
          <View style={{ alignSelf: "center" }}>
            <CircularProgressBar
              progress={35}
              size={100}
              imageSource={require("../../../../assets/profile_mock_image.jpg")}
            />
          </View>
          <Text style={profileNameText}>Vishnu_Y90</Text>
          <ProfileOptions
            onPressPreview={showProfilePreviewModal}
            onPressEditProfile={navigateToEditProfile}
          />
        </View>
        <ScrollView
          showsVerticalScrollIndicator={false}
          style={{ flex: 1, bottom: 80, marginTop: -80 }}
        >
          <View style={profileDetailsSection}>
            <ProfileDetailsSection />
          </View>
          <View style={{ flex: 1, marginTop: 10 }}>
            <View style={warningTextView}>
              <IconI
                name="warning-outline"
                size={15}
                color={Colors.primary000}
              />
              <Text style={warningText}>
                Most users with completed profiles get more connections. Let's
                make yours shine by adding some details!
              </Text>
            </View>
          </View>
          <View style={{ flex: 1, marginTop: 10 }}>
            <ProfileTaskSection profileCompletion={35} />
          </View>
        </ScrollView>
        <View
          style={{
            bottom: 0,
            position: "absolute",
            width: "100%",
            alignSelf: "center",
          }}
        >
          <BottomNavigationBar screenName={BottomNavigationScreens.PROFILE} />
        </View>
        <ProfilePreviewModal
          visible={profilePreviewVisible}
          hideModal={hideProfilePreviewModal}
        />
      </View>
    </View>
  );
};

export default MainProfileScreen;
