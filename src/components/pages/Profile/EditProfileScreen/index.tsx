import {
  CreateProfileScreenProps,
  ScreenNames,
} from "../../../../navigationTypes";
import {
  Dimensions,
  Image,
  ImageBackground,
  Platform,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { FC, useCallback, useState } from "react";
import { MainProfileType, ProfilePictureType } from "../../../../dataTypes";
import {
  useFocusEffect,
  useNavigation,
  useRoute,
} from "@react-navigation/native";

import BasicInformationSection from "../../../ui/organisms/BasicInformationSection";
import { Colors } from "../../../../../globalStyles";
import ComingSoonModal from "../../../ui/organisms/ComingSoonModal";
import DeepDivesSection from "../../../ui/organisms/DeepDivesSection";
import IconF from "react-native-vector-icons/Feather";
import ProfilePreviewModal from "../../../ui/organisms/ProfilePreviewModal";
import { ActivityIndicator, ProgressBar } from "react-native-paper";
import SparksSection from "../../../ui/organisms/SparksSection";
import styles from "./styles";
import {
  getProfileData,
  getProfilePercentage,
  getUploadedPictures,
} from "../../../../services/ProfileServices/ProfileService";
import { useGlobalContext } from "../../../../context/globalStore";
import { profilePercentage } from "../../../../utils/profilePercentage";

const EditProfileScreen: FC = () => {
  const navigation =
    useNavigation<
      CreateProfileScreenProps<ScreenNames.EditProfileScreen>["navigation"]
    >();

  const route =
    useRoute<
      CreateProfileScreenProps<ScreenNames.EditProfileScreen>["route"]
    >();

  // const [profileData, setProfileData] = useState<MainProfileType[]>([]);
  // const [uploadPictures, setUploadPictures] = useState<ProfilePictureType[]>(
  //   []
  // );
  // const [profilePercentage, setProfilePercentage] = useState<number>(0);
  const [isProfileUpdated, setIsProfileUpdated] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [profilePreviewVisible, setProfilePreviewVisible] =
    useState<boolean>(false);
  const {
    setProfileLoading,
    setProfileData,
    profileData,
    uploadPictures,
    setUploadPictures,
    handleFetchUserData,
  } = useGlobalContext();

  useFocusEffect(
    useCallback(() => {
      fetchUploadPictures();
      fetchProfilePercentage();
    }, [])
  );

  const fetchProfilePercentage = async () => {
    const percentage = await profilePercentage();
    setProfileData([
      { ...profileData[0], profilePercentage: percentage ? percentage : 0 },
    ]);
  };

  useFocusEffect(
    useCallback(() => {
      // fetchProfilePercentage();
      if (isProfileUpdated) {
        fetchProfilePercentage();
        fetchUploadPictures();
        setProfileLoading(true);
        handleFetchUserData();
      }
    }, [isProfileUpdated])
  );

  // const fetchProfilePercentage = async () => {
  //   setLoading(true);
  //   await getProfilePercentage()
  //     .then((res) => {
  //       if (res.error) {
  //         console.log("Error", res.error);
  //       } else {
  //         setProfilePercentage(
  //           res?.data ? res.data[0].profilePercentage || 0 : 0
  //         );
  //       }
  //     })
  //     .finally(() => {
  //       setLoading(false);
  //     });
  // };

  const fetchUploadPictures = async () => {
    setLoading(true);
    await getUploadedPictures()
      .then((res) => {
        if (res.error) {
          console.log("Error", res.error);
        } else {
          setUploadPictures(res.data || []);
        }
      })
      .finally(() => {
        setLoading(false);
      });
  };

  const fetchProfileDataForPreview = async () => {
    await getProfileData().then((res) => {
      if (res.error) {
        console.log("Error", res.error);
      } else {
        setProfilePreviewVisible(true);
        setProfileData(res.data || []);
      }
    });
  };

  const hideProfilePreviewModal = () => {
    setProfilePreviewVisible(false);
  };

  const showProfilePreviewModal = async () => {
    await fetchProfileDataForPreview();
  };

  const goBack = () => {
    navigation.goBack();
  };

  const progress: number = profileData[0]?.profilePercentage || 0;
  const progressBarWidth: number = Dimensions.get("window").width - 50;
  const progressPadding: number =
    (progressBarWidth / 100) * progress - (progress < 10 ? 0 : 35);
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

  const { width, height } = Dimensions.get("screen");
  return (
    <>
      <ImageBackground
        source={require("../../../../assets/splash_gradient.png")}
        style={container}
      >
        {loading ? (
          <ActivityIndicator
            style={topGradientView}
            size="large"
            animating={true}
            color={Colors.primary000}
          />
        ) : (
          <View
            style={[
              topGradientView,
              {
                paddingTop:
                  height > 800 ? (Platform.OS === "ios" ? "8%" : "5%") : 0,
              },
            ]}
          >
            <View style={headingContainer}>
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
              <ScrollView
                showsVerticalScrollIndicator={false}
                style={{ flex: 1 }}
              >
                <BasicInformationSection
                  setIsProfileUpdated={setIsProfileUpdated}
                />
                <View style={redDivider}></View>
                <DeepDivesSection setIsProfileUpdated={setIsProfileUpdated} />
                <View style={redDivider}></View>
                <SparksSection setIsProfileUpdated={setIsProfileUpdated} />
              </ScrollView>
            </View>
            <ProfilePreviewModal
              visible={profilePreviewVisible}
              hideModal={hideProfilePreviewModal}
              profileData={profileData}
              uploadPictures={uploadPictures}
            />
            <ComingSoonModal visible={false} onPressButton={goBack} />
          </View>
        )}
      </ImageBackground>
    </>
  );
};

export default EditProfileScreen;
