import {
  AuthStackScreenProps,
  ScreenNames,
} from "../../../navigationTypes";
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
import { FC, useCallback, useEffect, useMemo, useState } from "react";
import {
  HoroscopePersonDetailsType,
  MainProfileType,
  MatchProfileDataType,
  ProfilePictureType,
  ReportEnum,
} from "../../../dataTypes";
import {
  useFocusEffect,
  useNavigation,
  useRoute,
} from "@react-navigation/native";

import BottomNavigationBar from "../../ui/molecules/BottomNavigationBar";
import { BottomNavigationScreens, InteractionType } from "../../../constants";
import {
  Colors,
  FontFamily,
  FontSize,
  LineHeight,
} from "../../../../globalStyles";
import IconF from "react-native-vector-icons/Feather";
import IconO from "react-native-vector-icons/Octicons";
import ProfileDetailsSection from "../../ui/molecules/ProfileDetailsSection";
import ProfileImageCarousel from "../../ui/molecules/ProfileImageCarosel";
import {
  addBlockReason,
  getProfilePictureById,
  updateBlockReasonByUserId,
} from "../../../services/ProfileServices/ProfileService";
import styles from "./styles";
import WarningModal from "../../ui/organisms/WarningModal";
import useGqlMutation from "../../../graphQl/useGqlMutations";
import { CREATE_INTERACTION } from "../../../graphQl/MatchQueries/createInteraction";
import { useToast } from "react-native-toast-notifications";
import DTextInput from "../../ui/atoms/DTextInput";
import { RadioButton } from "react-native-paper";
import { convertDateToLastSeen } from "../../../utils/lastSeenText";

const ProfileDetailsScreen: FC = () => {
  const navigation =
    useNavigation<
      AuthStackScreenProps<ScreenNames.ProfileDetailsScreen>["navigation"]
    >();

  const route =
    useRoute<
      AuthStackScreenProps<ScreenNames.ProfileDetailsScreen>["route"]
    >();
  const toast = useToast();

  const { profileImages, profileData, boyDetails, girlDetails } =
    route.params as {
      profileImages: ProfilePictureType[];
      profileData: MatchProfileDataType;
      boyDetails: HoroscopePersonDetailsType;
      girlDetails: HoroscopePersonDetailsType;
    };

  // const [uploadPictures, setUploadPictures] = useState<ProfilePictureType[]>(
  //   []
  // );
  const [blockModalVisible, setBlockModalVisible] = useState(false);
  const [reason, setReason] = useState<ReportEnum | null>(null);
  const [reportDescription, setReportDescription] = useState("");

  const [checked, setChecked] = useState("");

  // useFocusEffect(
  //   useCallback(() => {
  //     const fetchUploadPictures = async () => {
  //       await getProfilePictureById(profileData.profile.id).then((res) => {
  //         if (res.error) {
  //           console.log("Error", res.error);
  //         } else {
  //           setUploadPictures(res?.data || []);
  //         }
  //       });
  //     };

  //     fetchUploadPictures();
  //   }, [])
  // );

  const reasonInputText = (
    <View
      style={{
        paddingTop: 0,
        paddingBottom: 25,
        paddingHorizontal: 40,
        flexDirection: "column",
      }}
    >
      <View
        style={{
          flexDirection: "row",
          marginBottom: 10,
        }}
      >
        <RadioButton.Android
          value="child_safety_concerns"
          status={checked === "child_safety_concerns" ? "checked" : "unchecked"}
          onPress={() => {
            setChecked("child_safety_concerns");
            setReason(ReportEnum.CHILD_SAFETY_CONCERNS);
            setReportDescription("Child safety concerns");
          }}
          color={Colors.primary300}
          uncheckedColor={Colors.primary600}
        />
        <Text
          style={{
            color: Colors.primary300,
            fontSize: FontSize.sizeSmall,
            fontFamily: FontFamily.interRegular,
            fontWeight: "400",
            paddingLeft: 10,
            alignSelf: "center",
          }}
        >
          Child safety concerns
        </Text>
      </View>

      <View
        style={{
          flexDirection: "row",
          marginBottom: 10,
        }}
      >
        <RadioButton.Android
          value="harassment_or_inappropriate_behavior"
          status={
            checked === "harassment_or_inappropriate_behavior"
              ? "checked"
              : "unchecked"
          }
          onPress={() => {
            setChecked("harassment_or_inappropriate_behavior");
            setReason(ReportEnum.HARASSMENT_OR_INAPPROPRIATE);
            setReportDescription("Harassment or Inappropriate behavior")
          }}
          color={Colors.primary300}
          uncheckedColor={Colors.primary600}
        />
        <Text
          style={{
            color: Colors.primary300,
            fontSize: FontSize.sizeSmall,
            fontFamily: FontFamily.interRegular,
            fontWeight: "400",
            paddingLeft: 10,
            alignSelf: "center",
          }}
        >
          Harassment or Inappropriate behavior
        </Text>
      </View>

      <View
        style={{
          flexDirection: "row",
          marginBottom: 10,
        }}
      >
        <RadioButton.Android
          value="fake_profiles_or_misrepresentation"
          status={
            checked === "fake_profiles_or_misrepresentation"
              ? "checked"
              : "unchecked"
          }
          onPress={() => {
            setChecked("fake_profiles_or_misrepresentation");
            setReason(ReportEnum.FAKE_PROFILE_OR_MISREPRESENTATION);
            setReportDescription("Fake profiles or misrepresentation")
          }}
          color={Colors.primary300}
          uncheckedColor={Colors.primary600}
        />
        <Text
          style={{
            color: Colors.primary300,
            fontSize: FontSize.sizeSmall,
            fontFamily: FontFamily.interRegular,
            fontWeight: "400",
            paddingLeft: 10,
            alignSelf: "center",
          }}
        >
          Fake profiles or misrepresentation
        </Text>
      </View>

      <View
        style={{
          flexDirection: "row",
          marginBottom: 10,
        }}
      >
        <RadioButton.Android
          value="other"
          status={checked === "other" ? "checked" : "unchecked"}
          onPress={() => {
            setChecked("other");
            setReportDescription("");
            setReason(ReportEnum.OTHER);
          }}
          color={Colors.primary300}
          uncheckedColor={Colors.primary600}
        />

        <Text
          style={{
            color: Colors.primary300,
            fontSize: FontSize.sizeSmall,
            fontFamily: FontFamily.interRegular,
            fontWeight: "400",
            paddingLeft: 10,
            alignSelf: "center",
          }}
        >
          Others
        </Text>
      </View>

      {checked === "other" && (
        <DTextInput
          placeholder="Describe the reason"
          value={reportDescription}
          onChangeText={(text) => setReportDescription(text)}
          placeholderTextColor={Colors.primary600}
        />
      )}
    </View>
  );

  const handleReportUser = async () => {
    try {
      if (!reason) {
        toast.show("Please select a reason to report", {
          type: "error",
        });
        return;
      }

      if (reason === ReportEnum.OTHER && !reportDescription) {
        toast.show("Please describe the reason to report", {
          type: "error",
        });
        return;
      }

      const { error } = await addBlockReason(
        profileData?.profile?.id,
        reportDescription,
        reason!
      );
      if (error) {
        console.log("Error in updating block reason", error);
      } else {
        toast.show("User Reported Successfully", {
          type: "success",
        });
        onCloseReport();
        // navigation.navigate(ScreenNames.SuggestionsScreen);
      }
    } catch (error) {
      console.error(error);
    }
  };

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

  const onCloseReport = () => {
    setReason(null);
    setReportDescription("");
    setChecked("");
    setBlockModalVisible(false);
  };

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
  const { height } = Dimensions.get("screen");
  return (
    <>
      <ImageBackground
        // source={{ uri: '"../../../../assets/splash_gradient.png"' }}
        source={require("../../../assets/splash_gradient.png")}
        style={container}
      >
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
            width: "100%",
            paddingHorizontal: 20,
            paddingTop: height > 800 ? (Platform.OS === "ios" ? 20 : 10) : 0,
          }}
        >
          <TouchableOpacity
            style={navigationWrapper}
            onPress={() => navigation.push(ScreenNames.SuggestionsScreen)}
          >
            <IconF
              style={iconView}
              name={"chevron-left"}
              size={24}
              color={Colors.primary100}
            />
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => setBlockModalVisible(true)}
            style={{
              backgroundColor: Colors.primary000,
              borderRadius: 20,
              padding: 8,
              flexDirection: "row",
              alignItems: "center",
              gap: 4,
              marginBottom: 10,
            }}
          >
            <IconF name={"alert-circle"} size={20} color={Colors.primary300} />
            <Text style={{ color: Colors.primary300, fontSize: 14 }}>
              Report User
            </Text>
          </TouchableOpacity>
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{
            flexGrow: 1,
            paddingVertical: "5%",
          }}
        >
          <View style={carouselContainer}>
            <ProfileImageCarousel profileImages={profileImages} />
          </View>
          <View style={imageContentContainer}>
            <View style={{ flexDirection: "column" }}>
              <Text style={contentTitleText}>
                {profileData?.profile?.displayName || ""}
              </Text>
              <View style={{ flexDirection: "row" }}>
                {profileData?.onlineStatus ? (
                  <View
                    style={{
                      flexDirection: "row",
                      alignItems: "center",
                      gap: 5,
                    }}
                  >
                    <IconO
                      name="dot-fill"
                      size={20}
                      color={Colors.secondary000}
                    />
                    <Text>Online</Text>
                  </View>
                ) : (
                  <Text style={{
                    color: Colors.primary300,
                  }}>{convertDateToLastSeen(profileData?.lastSeen)}</Text>
                )}
              </View>
            </View>

            <View style={percentageWrapper}>
              <Text style={percentageText}>
                {profileData?.profile?.profilePercentage ?? 0}%
              </Text>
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
          {/* <BottomNavigationBar
            screenName={BottomNavigationScreens.SUGGESTIONS}
          /> */}
        </View>
      </ImageBackground>

      <WarningModal
        visible={blockModalVisible}
        hideModal={onCloseReport}
        onPressButton={handleReportUser}
        title="Report User"
        descriptionValue="Are you sure you want to report this user? This action cannot be undone."
        buttonTitle="Report"
        buttonSize="small"
        skipTextEnabled={true}
        skipTextValue="Cancel"
        onPressSkip={onCloseReport}
        extra={reasonInputText}
        disableAutoCloseWhenButtonPressed={true}
      />
    </>
  );
};

export default ProfileDetailsScreen;
