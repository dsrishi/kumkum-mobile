import {
  AuthStackScreenProps,
  ScreenNames,
} from "../../../../navigationTypes";
import {
  BackHandler,
  Dimensions,
  ImageBackground,
  Platform,
  ScrollView,
  Text,
  View,
} from "react-native";
import React, { FC, useEffect, useState } from "react";
import { useNavigation } from "@react-navigation/native";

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
import { useGlobalContext } from "../../../../context/globalStore";
import MainProfileSkeleton from "../../../ui/molecules/MainProfileSkeleton";

const MainProfileScreen: FC = () => {
  const navigation =
    useNavigation<
      AuthStackScreenProps<ScreenNames.MainProfileScreen>["navigation"]
    >();

  useEffect(() => {
    const backAction = () => {
      return true;
    };

    const backHandler = BackHandler.addEventListener(
      "hardwareBackPress",
      backAction
    );

    return () => backHandler.remove();
  }, []);

  const {
    isUnreadNotifications,
    profileData,
    authorization,
    maritalStatus,
    location,
    isLoading,
  } = useGlobalContext();
  const [profilePreviewVisible, setProfilePreviewVisible] =
    useState<boolean>(false);
  // const [isNotification, setIsNotification] = useState<boolean>(false);
  // encryptMessage("Hello World");

  const navigateToEditProfile = () => {
    navigation.push(ScreenNames.EditProfileScreen);
  };

  const navigateToSettings = () => {
    navigation.push(ScreenNames.SettingsScreen);
  };

  const hideProfilePreviewModal = () => {
    setProfilePreviewVisible(false);
  };

  const showProfilePreviewModal = () => {
    setProfilePreviewVisible(true);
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

  const { width, height } = Dimensions.get("screen");

  return (
    <>
      <ImageBackground
        source={require("../../../../assets/splash_gradient.png")}
        style={container}
      >
        <View
          style={[
            topGradientView,
            {
              paddingTop: height > 800 ? (Platform.OS === "ios" ? 20 : 10) : 0,
            },
          ]}
        >
          {isLoading ? (
            <MainProfileSkeleton />
          ) : (
            <>
              <View style={gradientView}>
                <View
                  style={{
                    top: 0,
                    position: "absolute",
                    width: "100%",
                    flexDirection: "row",
                    justifyContent: "flex-end",
                    zIndex: 1000
                  }}
                >
                  <NotificationIcon
                    newNotifications={isUnreadNotifications}
                    navigate={() => {
                      navigation.navigate(ScreenNames.NotificationScreen);
                    }}
                  />
                </View>

                <View style={profileImageSection}>
                  <View style={{ alignSelf: "center" }}>
                    <CircularProgressBar
                      progress={profileData?.profilePercentage || 0}
                      size={100}
                      imageSource={
                        profileData?.profilePictures &&
                        profileData?.profilePictures?.length > 0
                          ? {
                              uri: profileData?.profilePictures![0]?.blobUrl,
                            }
                          : null
                      }
                      loading={false}
                    />
                  </View>
                  <Text style={profileNameText}>
                    {profileData?.displayName || ""}
                  </Text>
                  <ProfileOptions
                    onPressPreview={showProfilePreviewModal}
                    onPressEditProfile={navigateToEditProfile}
                    onPressSettings={navigateToSettings}
                  />
                </View>
              </View>

              <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{ flexGrow: 1 }}
              >
                <View>
                  <ProfileDetailsSection
                    profileDetails={profileData!}
                    phone={authorization?.phone!}
                    location={location}
                    maritalStatus={maritalStatus}
                    loading={false}
                  />
                </View>
                {profileData?.profilePercentage !== 100 && (
                  <View
                    style={{
                      paddingVertical: 10,
                    }}
                  >
                    <View
                      style={[
                        warningTextView,
                        {
                          alignItems: "center",
                          justifyContent: "center",
                          width: "100%",
                          flexDirection: "row",
                          gap: 2
                        },
                      ]}
                    >
                      <IconI
                        name="warning-outline"
                        size={15}
                        color={Colors.primary000}
                      />
                      <Text style={warningText}>
                        Most users with completed profiles get more connections.
                        Let's make yours shine by adding some details!
                      </Text>
                    </View>
                  </View>
                )}

                <View style={{ paddingVertical: 5 }}>
                  <ProfileTaskSection />
                </View>
              </ScrollView>
            </>
          )}

          {/* <BottomNavigationBar screenName={BottomNavigationScreens.PROFILE} /> */}
        </View>
      </ImageBackground>
      <ProfilePreviewModal
        visible={profilePreviewVisible}
        hideModal={hideProfilePreviewModal}
        profileData={profileData!}
      />
    </>
  );
};

export default MainProfileScreen;
