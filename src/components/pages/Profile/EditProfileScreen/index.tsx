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
} from "../../../../services/ProfileServices/ProfileService";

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

  const [fetchProfileData, setFetchProfileData] = useState<MainProfileType[]>(
    []
  );
  const [profilePercentage, setProfilePercentage] = useState<number>(0);
  const [isProfileUpdated, setIsProfileUpdated] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  
  useFocusEffect(
    useCallback(() => {
      setIsLoading(true);
      setTimeout(() => {
        setIsLoading(false);
      }, 100);
    }, [])
  );

  useFocusEffect(
    useCallback(() => {
      fetchProfilePercentage();
    }, [isProfileUpdated])
  );

  const fetchProfilePercentage = async () => {
    await getProfilePercentage().then((res) => {
      if (res.error) {
        console.log("Error", res.error);
      } else {
        setProfilePercentage(
          res?.data ? res.data[0].profilePercentage || 0 : 0
        );
      }
    });
  };

  const fetchProfileDataForPreview = async () => {
    await getProfileData().then((res) => {
      if (res.error) {
        console.log("Error", res.error);
      } else {
        setProfilePreviewVisible(true);
        setFetchProfileData(res.data || []);
      }
    });
  };

  const [profilePreviewVisible, setProfilePreviewVisible] =
    useState<boolean>(false);

  const hideProfilePreviewModal = () => {
    setProfilePreviewVisible(false);
  };

  const showProfilePreviewModal = async () => {
    await fetchProfileDataForPreview();
  };

  const goBack = () => {
    navigation.goBack();
  };

  const progress: number = profilePercentage;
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
      {isLoading ? (
        <ActivityIndicator
          style={{ alignSelf: "center", justifyContent: "center", flex: 8 }}
          size="large"
          color={Colors.primary1000}
        />
      ) : (
        <View>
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
              profileData={fetchProfileData}
              uploadPictures={uploadPictures}
            />
            <ComingSoonModal visible={false} onPressButton={goBack} />
          </View>
        </View>
      )}
    </View>
  );
};

export default EditProfileScreen;
