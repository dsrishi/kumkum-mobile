import {
  BottomNavigationScreenProps,
  ScreenNames,
} from "../../../navigationTypes";
import {
  Dimensions,
  Image,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { FC, useEffect, useState } from "react";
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
    navigation.navigate(ScreenNames.ProfileHoroscopeScreen, {
      boyDetails: boyDetails,
      girlDetails: girlDetails,
    });
  };

  useEffect(() => {
    const fetchUploadPictures = async () => {
      await getProfilePictureById(profileData.profile.id).then((res) => {
        if (res.error) {
          console.log("Error", res.error);
        } else {
          setUploadPictures(res.data || []);
        }
      });
    };

    fetchUploadPictures();
  }, []);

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
    <View style={container}>
      <View style={gradientView}>
        <Image
          style={innerGradientView}
          resizeMode="cover"
          source={require("../../../assets/splash_gradient.png")}
        />
      </View>
      <View style={topGradientView}>
        <View style={{ flex: 1 }}>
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
        <View style={{ flex: 8, top: -20 }}>
          <ScrollView
            showsVerticalScrollIndicator={false}
            style={{ maxHeight: "90%" }}
          >
            <View style={carouselContainer}>
              <ProfileImageCarousel profileImages={uploadPictures} />
            </View>
            <View style={imageContentContainer}>
              <View style={{ flexDirection: "column" }}>
                <Text style={contentTitleText}>
                  {profileData?.profile.displayName}
                </Text>
                <View style={{ flexDirection: "row" }}>
                  <IconO
                    name="dot-fill"
                    size={20}
                    color={Colors.secondary000}
                  />
                  {/* //matching percentage issue */}
                  <Text style={subContentText}>Last seen Today</Text>
                </View>
              </View>
              <View>
                <View style={percentageWrapper}>
                  <Text style={percentageText}>
                    {profileData?.profile.profilePercentage}%
                  </Text>
                </View>
              </View>
            </View>
            <View style={{ flex: 3 }}>
              <View style={descriptionWrapper}>
                <View style={{ flexDirection: "row" }}>
                  <Text>👋</Text>
                  <Text style={descriptionText}>
                    {profileData?.profile?.bio}
                  </Text>
                </View>
              </View>
              <ProfileDetailsSection
                profileDetails={profileData.profile}
                isInProfileDetailsPage
                onPressHoroscope={navigateToProfileHoroscopeScreen}
              />
            </View>
          </ScrollView>
        </View>
        <View
          style={{
            bottom: 0,
            position: "absolute",
            width: "100%",
            alignSelf: "center",
            paddingHorizontal: 20,
          }}
        >
          <BottomNavigationBar
            screenName={BottomNavigationScreens.SUGGESTIONS}
          />
        </View>
      </View>
    </View>
  );
};

export default ProfileDetailsScreen;
