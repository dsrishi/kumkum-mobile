import {
  CreateProfileScreenProps,
  ScreenNames,
} from "../../../../navigationTypes";
import {
  BackHandler,
  Dimensions,
  Image,
  ImageBackground,
  Platform,
  ScrollView,
  Text,
  View,
} from "react-native";
import {
  LocationType,
  MainProfileType,
  NotificationDataType,
  NotificationType,
  ProfilePictureType,
} from "../../../../dataTypes";
import React, { FC, useCallback, useEffect, useState } from "react";
import {
  checkAllNotificationsRead,
  getMarital,
  getNotificationData,
  getProfileData,
  getUploadedPictures,
} from "../../../../services/ProfileServices/ProfileService";
import { useFocusEffect, useNavigation } from "@react-navigation/native";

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
import { checkAuthMethod } from "../../../../services/supabase/SupabaseAuth";
import {
  fetchLocation,
  getAddressFromCoordinates,
} from "../../../../helpers/LocationHelper/LocationHelper";
import { ActivityIndicator } from "react-native-paper";
import { useGlobalContext } from "../../../../context/globalStore";
import { profilePercentage } from "../../../../utils/profilePercentage";
import MainProfileSkeleton from "../../../ui/molecules/MainProfileSkeleton";
import { containsBadWord } from "../../../../utils/wordcheck";
import {
  decryptMessage,
  encryptMessage,
} from "../../../../utils/encryptDecrypt";

const MainProfileScreen: FC = () => {
  const navigation =
    useNavigation<
      CreateProfileScreenProps<ScreenNames.MainProfileScreen>["navigation"]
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

  // useEffect(() => {
  //   const unsubscribe = navigation.addListener('beforeRemove', (e) => {
  //     e.preventDefault(); // Prevent the default behavior
  //   });

  //   return unsubscribe;
  // }, [navigation]);

  // const [profileData, setProfileData] = useState<MainProfileType[]>([]);
  // const [uploadPictures, setUploadPictures] = useState<ProfilePictureType[]>(
  //   []
  // );
  // const [phone, setPhone] = useState("");
  // const [maritalStatus, setMaritalStatus] = useState("");
  // const [location, setLocation] = useState<string>("");
  // const [isLoading, setIsLoading] = useState<boolean>(false);
  const {
    profileLoading,
    setProfileLoading,
    isUnreadNotifications,
    profileData,
    setProfileData,
    uploadPictures,
    setUploadPictures,
    phone,
    setPhone,
    maritalStatus,
    setMaritalStatus,
    location,
    setLocation,
    isLoading,
    setIsLoading,
    handleFetchUserData,
  } = useGlobalContext();
  const [profilePreviewVisible, setProfilePreviewVisible] =
    useState<boolean>(false);
  // const [isNotification, setIsNotification] = useState<boolean>(false);
  encryptMessage("Hello World");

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

  // async function fetchCheckAuthMethod() {
  //   const method = await checkAuthMethod();
  //   if (method) {
  //     setPhone(method?.phone ? method?.phone : "");
  //   }
  // }

  // async function getMaritalStatus() {
  //   const data = await getMarital();
  //   if (data?.error) {
  //     console.log("getMaritalStatus error", data?.error);
  //   } else {
  //     setMaritalStatus(data?.data?.answer);
  //   }
  // }

  // const fetchCurrentLocation = async () => {
  //   const location: LocationType = (await fetchLocation()) as LocationType;
  //   await getAddressFromCoordinates(
  //     location.coords.latitude,
  //     location.coords.longitude
  //   ).then((res) => {
  //     if (res) {
  //       setLocation(res);
  //     } else {
  //       console.log("Error in fetching address from coordinates");
  //     }
  //   });
  // };

  // const fetchProfileData = async () => {
  //   await getProfileData().then((res) => {
  //     if (res.error) {
  //       console.log("Error", res.error);
  //     } else {
  //       setProfileData(res.data || []);
  //     }
  //   });
  // };

  // const fetchUploadPictures = async () => {
  //   await getUploadedPictures().then((res) => {
  //     if (res.error) {
  //       console.log("Error", res.error);
  //     } else {
  //       setUploadPictures(res.data || []);
  //     }
  //   });
  // };

  // const fetchNotificationRead = async () => {
  //   await checkAllNotificationsRead().then((res) => {
  //     if (res) {
  //       setIsNotification(true);
  //     }
  //   });
  // };

  // const handleLoad = async () => {
  //   setIsLoading(true);
  //   try {
  //     const results = await Promise.allSettled([
  //       await fetchProfileData(),
  //       await fetchUploadPictures(),
  //       await fetchCheckAuthMethod(),
  //       await getMaritalStatus(),
  //       await fetchCurrentLocation(),
  //     ]);

  //     // Process results
  //     results.forEach((result, index) => {
  //       if (result.status === "fulfilled") {
  //       } else {
  //         console.log(`Method ${index + 1} failed with:`, result.reason);
  //       }
  //     });
  //   } catch (err) {
  //     console.error("Unexpected error:", err);
  //   } finally {
  //     setIsLoading(false);
  //   }
  // };

  // useFocusEffect(
  //   useCallback(() => {
  //     if (!profileData.length) {
  //       handleFetchUserData();
  //       setProfileLoading(false);
  //     }
  //   }, [profileData, uploadPictures])
  // );

  // let isActive = true;
  // useFocusEffect(
  //   useCallback(() => {
  //     if (isActive) {
  //       // fetchNotificationRead();
  //       handleLoad();
  //     }

  //     return () => {
  //       isActive = false;
  //     };
  //   }, [])
  // );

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
                      progress={profileData[0]?.profilePercentage || 0}
                      size={100}
                      imageSource={{
                        uri: uploadPictures[uploadPictures.length - 1]?.blobUrl,
                      }}
                      loading={false}
                    />
                  </View>
                  <Text style={profileNameText}>
                    {profileData[0]?.displayName || ""}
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
                    profileDetails={profileData[0]}
                    phone={phone}
                    location={location}
                    maritalStatus={maritalStatus}
                    loading={false}
                  />
                </View>
                {profileData[0]?.profilePercentage !== 100 && (
                  <View style={{ paddingVertical: 10 }}>
                    <View style={warningTextView}>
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
                  <ProfileTaskSection
                    profileData={profileData}
                    uploadPictures={uploadPictures}
                    profileCompletion={profileData[0]?.profilePercentage}
                  />
                </View>
              </ScrollView>
            </>
          )}

          <BottomNavigationBar screenName={BottomNavigationScreens.PROFILE} />
        </View>
      </ImageBackground>
      <ProfilePreviewModal
        visible={profilePreviewVisible}
        hideModal={hideProfilePreviewModal}
        profileData={profileData}
        uploadPictures={uploadPictures}
      />
    </>
  );
};

export default MainProfileScreen;
