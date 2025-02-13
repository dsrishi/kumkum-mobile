import {
  BottomNavigationScreenProps,
  ScreenNames,
} from "../../../navigationTypes";
import {
  Dimensions,
  Image,
  ImageBackground,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { FC, useEffect, useMemo, useState } from "react";
import {
  HoroscopePersonDetailsType,
  MainProfileType,
  MatchProfileDataType,
  ProfilePictureType,
} from "../../../dataTypes";
import { useNavigation, useRoute } from "@react-navigation/native";

import BottomNavigationBar from "../../ui/molecules/BottomNavigationBar";
import { BottomNavigationScreens } from "../../../constants";
import { Colors } from "../../../../globalStyles";
import IconF from "react-native-vector-icons/Feather";
import IconO from "react-native-vector-icons/Octicons";
import ProfileDetailsSection from "../../ui/molecules/ProfileDetailsSection";
import ProfileImageCarousel from "../../ui/molecules/ProfileImageCarosel";
import { getProfilePictureById } from "../../../services/ProfileServices/ProfileService";
import styles from "./styles";

const ProfileDetailsScreen: FC = () => {
  const navigation =
    useNavigation<
      BottomNavigationScreenProps<ScreenNames.ProfileDetailsScreen>["navigation"]
    >();

  const route =
    useRoute<
      BottomNavigationScreenProps<ScreenNames.ProfileDetailsScreen>["route"]
    >();

  const { profileData, boyDetails, girlDetails } = route.params as {
    profileData: MatchProfileDataType;
    boyDetails: HoroscopePersonDetailsType;
    girlDetails: HoroscopePersonDetailsType;
  };

  const [uploadPictures, setUploadPictures] = useState<ProfilePictureType[]>(
    []
  );

  const width = Dimensions.get("window").width;

  const navigateToProfileHoroscopeScreen = () => {
    try {
      navigation.navigate(ScreenNames.ProfileHoroscopeScreen, {
        boyDetails: boyDetails,
        girlDetails: girlDetails,
      });
    } catch (error) {
      console.warn("Navigation failed:", error);
    }
  };

  useEffect(() => {
    const fetchUploadPictures = async () => {
      await getProfilePictureById(profileData.profile.id).then((res) => {
        if (res.error) {
          console.log("Error", res.error);
        } else {
          setUploadPictures(res?.data || []);
        }
      });
    };

    fetchUploadPictures();
  }, []);

  const memoizedCarousel = useMemo(
    () => <ProfileImageCarousel profileImages={uploadPictures} />,
    [uploadPictures]
  );

  const {
    container,
    gradientView,
    innerGradientView,
    topGradientView,
    navigationWrapper,
    iconView,
    navigationText,
    carouselContainer,
    imageContentContainer,
    contentTitleText,
    subContentText,
    percentageWrapper,
    percentageText,
    descriptionWrapper,
    descriptionText,
  } = styles();
  return (
    <>
      <ImageBackground
        // source={{ uri: '"../../../../assets/splash_gradient.png"' }}
        source={require("../../../assets/splash_gradient.png")}
        style={container}
      >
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

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{
            flexGrow: 1,
            paddingVertical: "5%",
          }}
        >
          <View style={carouselContainer}>{memoizedCarousel}</View>
          <View style={imageContentContainer}>
            <View style={{ flexDirection: "column" }}>
              <Text style={contentTitleText}>
                {profileData?.profile?.displayName || ""}
              </Text>
              <View style={{ flexDirection: "row" }}>
                {/* <IconO
                    name="dot-fill"
                    size={20}
                    color={Colors.secondary000}
                  />

                  <Text style={subContentText}>Last seen Today</Text> */}
              </View>
            </View>
            <View>
              <View style={percentageWrapper}>
                <Text style={percentageText}>
                  {profileData?.profile?.profilePercentage ?? 0}%
                </Text>
              </View>
            </View>
          </View>
          <View style={{ flex: 3 }}>
            <View style={descriptionWrapper}>
              <View style={{ flexDirection: "row" }}>
                <Text>👋</Text>
                <Text style={descriptionText}>{profileData?.profile?.bio}</Text>
              </View>
            </View>
            <ProfileDetailsSection
              profileDetails={profileData.profile}
              isInProfileDetailsPage
              onPressHoroscope={navigateToProfileHoroscopeScreen}
            />
          </View>
        </ScrollView>
        <View
          style={{
            paddingHorizontal: 20,
          }}
        >
          <BottomNavigationBar
            screenName={BottomNavigationScreens.SUGGESTIONS}
          />
        </View>
      </ImageBackground>
    </>
  );
};

export default ProfileDetailsScreen;
