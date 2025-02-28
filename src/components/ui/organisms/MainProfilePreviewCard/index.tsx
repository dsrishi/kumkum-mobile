import Animated, {
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from "react-native-reanimated";
import {
  Dimensions,
  Image,
  Platform,
  TouchableOpacity,
  View,
} from "react-native";
import { FC, useEffect, useState } from "react";
import {
  Gesture,
  GestureDetector,
  GestureHandlerRootView,
  ScrollView,
} from "react-native-gesture-handler";
import {
  LocationType,
  MatchProfileDataType,
  ProfilePictureType,
  ReportEnum,
} from "../../../../dataTypes";

import { CREATE_INTERACTION } from "../../../../graphQl/MatchQueries/createInteraction";
import {
  Colors,
  FontFamily,
  FontSize,
  LineHeight,
} from "../../../../../globalStyles";
import IconI from "react-native-vector-icons/Ionicons";
import IconMC from "react-native-vector-icons/MaterialCommunityIcons";
import IconO from "react-native-vector-icons/Octicons";
import { InteractionType } from "../../../../constants";
import React from "react";
import { ActivityIndicator, RadioButton, Text } from "react-native-paper";
import { calculateAge } from "../../../../helpers/Utils/Utils";
import {
  addBlockReason,
  getMarital,
  getProfilePictureById,
  getSuggsesstionMarital,
} from "../../../../services/ProfileServices/ProfileService";
import styles from "./styles";
import useGqlMutation from "../../../../graphQl/useGqlMutations";
import { BlurView } from "@react-native-community/blur";
import {
  fetchLocation,
  getAddressFromCoordinates,
} from "../../../../helpers/LocationHelper/LocationHelper";
import WarningModal from "../WarningModal";
import IconF from "react-native-vector-icons/Feather";
import DTextInput from "../../atoms/DTextInput";
import { useGlobalContext } from "../../../../context/globalStore";
import { useToast } from "react-native-toast-notifications";
interface Props {
  item: MatchProfileDataType;
  onSwipe: () => void;
  onPressHoroscope: () => void;
  onPressViewMore: (profileImages: ProfilePictureType[]) => void;
  navigateToMatchScreen: (partnerId: string, percentage: number) => void;
  // onReportUser?: (
  //   userId: string,
  //   reportDescription: string,
  //   reason: ReportEnum
  // ) => void;
  hideEmoji?: boolean;
  isLoading: boolean;
}

const MainProfilePreviewCard: FC<Props> = ({
  item,
  onSwipe,
  onPressHoroscope,
  onPressViewMore,
  navigateToMatchScreen,
  // onReportUser,
  hideEmoji = false,
  isLoading,
}) => {
  const toast = useToast();
  const { profileData } = useGlobalContext();
  const [uploadPictures, setUploadPictures] = useState<ProfilePictureType[]>(
    []
  );
  const [blockModalVisible, setBlockModalVisible] = useState(false);
  useEffect(() => {
    const fetchUploadPictures = async () => {
      await getProfilePictureById(item.profile.id).then((res) => {
        if (res.error) {
          console.log("Error", res.error);
        } else {
          setUploadPictures(res.data || []);
        }
      });
    };

    fetchUploadPictures();
  }, []);

  const clamp = (val: number, min: number, max: number) => {
    return Math.min(Math.max(val, min), max);
  };

  const { width, height } = Dimensions.get("screen");

  const ROTATION_FACTOR = 7;
  const SWIPE_VELOCITY = 800;
  const SWIPE_THRESHOLD = 120;

  const translationX = useSharedValue(0);
  const translationY = useSharedValue(0);
  const rotation = useSharedValue(0);
  const scale = useSharedValue(1);
  const opacity = useSharedValue(1);
  const likeOpacity = useSharedValue(0);
  const dislikeOpacity = useSharedValue(0);

  const animatedStyles = useAnimatedStyle(() => ({
    transform: [
      { translateX: translationX.value },
      { translateY: translationY.value },
      { rotate: `${rotation.value}deg` },
      { scale: scale.value },
    ],
    opacity: opacity.value,
  }));

  const likeAnimatedStyles = useAnimatedStyle(() => ({
    opacity: likeOpacity.value,
  }));

  const dislikeAnimatedStyles = useAnimatedStyle(() => ({
    opacity: dislikeOpacity.value,
  }));

  const [interaction, { loading, data, error, reset }] =
    useGqlMutation(CREATE_INTERACTION);

  const createInteraction = async (interactionType: InteractionType) => {
    try {
      if (!loading && !error) {
        const variables = {
          createInteractionInput: {
            partnerId: item.profile.id,
            interactionType: interactionType,
            matchedPercentage: item.percentage,
          },
        };
        await interaction({
          variables,
        }).then((res) => {
          if (res.data) {
            console.log("message : ", res.data.createInteraction.data.message);
            if (res.data.createInteraction.data.message === "It's a Match") {
              console.log("It's a match");
              navigateToMatchScreen(item.profile.id, item.percentage);
            }
          }
        });
      }
    } catch (error) {
      console.error(error);
    }
  };

  const relocateTo = (x: number, y: number) => {
    translationX.value = withSpring(x);
    translationY.value = withSpring(y);
    rotation.value = withSpring(0);
  };

  const isSwipeToTopRight = (dx: number, dy: number) => {
    const angle = Math.atan2(dy, dx) * (180 / Math.PI);
    return angle > -45 && angle < 45 && dy < -50; // Customize the threshold as needed
  };

  const isSwipeToBottomLeft = (dx: number, dy: number) => {
    const angle = Math.atan2(dy, dx) * (180 / Math.PI);
    return (angle > 135 || angle < -135) && dy > 50; // Customize the threshold as needed
  };

  const isSwipeUp = (dx: number, dy: number) => {
    const angle = Math.atan2(dy, dx) * (180 / Math.PI);
    return angle > -135 && angle < -45 && dy < 0;
  };

  const isSwipeToTopLeft = (dx: number, dy: number) => {
    const angle = Math.atan2(dy, dx) * (180 / Math.PI);
    return angle > -135 && angle < -45 && dx < 0 && dy < 0;
  };

  const pan = Gesture.Pan()
    .minDistance(1)
    .onBegin(() => {
      scale.value = withSpring(1.05, { damping: 15 });
    })
    .onUpdate((event) => {
      const maxTranslateX = width / 2;
      const maxTranslateY = height / 2;

      if (
        isSwipeUp(event.translationX, event.translationY) ||
        isSwipeToTopLeft(event.translationX, event.translationY)
      ) {
        return;
      }

      translationX.value = event.translationX;
      translationY.value = event.translationY;

      // Smoother rotation based on drag distance
      rotation.value = (event.translationX / maxTranslateX) * ROTATION_FACTOR;

      // Smooth opacity transitions for like/dislike overlays
      if (event.translationX > 0) {
        likeOpacity.value = withSpring(
          Math.min(event.translationX / SWIPE_THRESHOLD, 1),
          {
            damping: 15,
            stiffness: 100,
          }
        );
        dislikeOpacity.value = withSpring(0, { damping: 15 });
      } else {
        dislikeOpacity.value = withSpring(
          Math.min(-event.translationX / SWIPE_THRESHOLD, 1),
          {
            damping: 15,
            stiffness: 100,
          }
        );
        likeOpacity.value = withSpring(0, { damping: 15 });
      }
    })
    .onEnd((event) => {
      const dx = event.translationX;
      const dy = event.translationY;
      const velocityX = event.velocityX;

      const shouldSwipe =
        Math.abs(dx) > SWIPE_THRESHOLD || Math.abs(velocityX) > SWIPE_VELOCITY;

      if (shouldSwipe) {
        const swipeDirection = dx > 0 ? width * 1.5 : -width * 1.5;

        translationX.value = withSpring(swipeDirection, {
          velocity: velocityX,
          stiffness: 100,
          damping: 12,
        });
        translationY.value = withSpring(dy, {
          velocity: event.velocityY,
          stiffness: 100,
          damping: 12,
        });
        rotation.value = withSpring(dx > 0 ? 45 : -45, {
          stiffness: 100,
          damping: 12,
        });
        opacity.value = withTiming(0, { duration: 300 }, () => {
          runOnJS(createInteraction)(
            dx > 0 ? InteractionType.LIKE : InteractionType.DISLIKE
          );
          runOnJS(onSwipe)();
        });
      } else {
        // Reset card position with spring animation
        translationX.value = withSpring(0, {
          velocity: velocityX,
          stiffness: 200,
          damping: 15,
        });
        translationY.value = withSpring(0, {
          velocity: event.velocityY,
          stiffness: 200,
          damping: 15,
        });
        rotation.value = withSpring(0, {
          stiffness: 200,
          damping: 15,
        });
        likeOpacity.value = withTiming(0, { duration: 200 });
        dislikeOpacity.value = withTiming(0, { duration: 200 });
      }
      scale.value = withSpring(1, { damping: 15 });
    })
    .runOnJS(true);

  const {
    modalContainer,
    modalWrapper,
    imageContainer,
    imageContentContainer,
    contentTitleText,
    subContentText,
    percentageWrapper,
    percentageText,
    descriptionWrapper,
    descriptionText,
    detailRowWrapper,
    detailRowInnerWrapperLeft,
    detailRowInnerWrapperRight,
    detailsText,
    textButton,
    likeActionWrapper,
    likeActionText,
    likeActionEmoji,
    dislikeActionWrapper,
    actionWrapper,
    actionContainer,
    emojiText,
    actionText,
  } = styles(width, height);

  useEffect(() => {
    fetchCurrentLocation();
    getMaritalStatus();
  }, [item]);

  const [location, setLocation] = useState<string>("");
  const [maritalStatus, setMaritalStatus] = useState<string>("");
  const [reason, setReason] = useState<ReportEnum | null>(null);
  const [reportDescription, setReportDescription] = useState("");
  const [checked, setChecked] = useState("");

  const onCloseReport = () => {
    setBlockModalVisible(false);
    setReason(null);
    setReportDescription("");
    setChecked("");
  }

  type DetailItem = {
    icon: JSX.Element;
    text: string | number | undefined;
  };
  const fetchCurrentLocation = async () => {
    const location: LocationType = (await fetchLocation()) as LocationType;
    await getAddressFromCoordinates(
      item.profile.latitude,
      item.profile.longitude
    ).then((res) => {
      if (res) {
        setLocation(res);
      } else {
        console.log("Error in fetching address from coordinates");
      }
    });
  };

  async function getMaritalStatus() {
    const data = await getSuggsesstionMarital(item.profile.id);
    if (data?.error) {
      console.log("getMaritalStatus error", data?.error);
    } else {
      setMaritalStatus(data?.data?.answer);
    }
  }
  const ProfileDetailRow = () => {
    // Create initial data array with all possible items
    const allDetails: DetailItem[] = [
      {
        icon: (
          <IconI name="briefcase-outline" size={18} color={Colors.primary600} />
        ),
        text: item.profile.career && item.profile.career,
      },
      {
        icon: (
          <IconI name="location-outline" size={20} color={Colors.primary300} />
        ),
        text: location && location,
      },
      {
        icon: (
          <IconI
            name="heart-half-outline"
            size={20}
            color={Colors.primary300}
          />
        ),
        text: maritalStatus && maritalStatus,
      },
      {
        icon: (
          <IconMC
            name="cake-variant-outline"
            size={20}
            color={Colors.primary300}
          />
        ),
        text:
          item?.profile?.dateOfBirth &&
          `${calculateAge(item?.profile?.dateOfBirth)}yrs`,
      },
      {
        icon: (
          <IconMC name="arrow-up-down" size={20} color={Colors.primary300} />
        ),
        text:
          item?.profile?.height?.toString() && item?.profile?.height !== 1
            ? `${item?.profile?.height.toString()} cm`
            : "",
      },
      {
        icon: (
          <IconI
            name="star-half-outline"
            size={18}
            style={{ paddingTop: 5 }}
            color={Colors.primary600}
          />
        ),
        text:
          item?.profile?.horoscopePref !== "IDontBelieveInHoroscopes"
            ? "View Horoscope"
            : undefined,
      },
    ];

    // Filter out invalid entries and create a single array of valid items
    const validDetails = allDetails.filter((item) => item.text);

    // Distribute details between left and right columns
    const leftDetails: DetailItem[] = [];
    const rightDetails: DetailItem[] = [];

    validDetails.forEach((item, index) => {
      if (index % 2 === 0) {
        leftDetails.push(item);
      } else {
        rightDetails.push(item);
      }
    });

    return leftDetails.map((leftItem: DetailItem, index: number) => (
      <View key={index} style={detailRowWrapper}>
        <View key={leftItem.text} style={detailRowInnerWrapperLeft}>
          {leftDetails[index].icon}

          {leftItem.text === "View Horoscope" &&
          profileData[0]?.horoscopePref !== "IDontBelieveInHoroscopes" ? (
            <TouchableOpacity style={textButton} onPress={onPressHoroscope}>
              <Text style={detailsText}>Check Horoscope Match</Text>
            </TouchableOpacity>
          ) : (
            <Text style={detailsText}>{leftItem.text || "Not provided"}</Text>
          )}
        </View>
        {rightDetails[index] && (
          <View
            key={rightDetails[index].text}
            style={detailRowInnerWrapperRight}
          >
            {profileData[0]?.horoscopePref !== "IDontBelieveInHoroscopes"
              ? rightDetails[index].icon
              : null}
            {rightDetails[index].text === "View Horoscope" ? (
              profileData[0]?.horoscopePref !== "IDontBelieveInHoroscopes" ? (
                <TouchableOpacity style={textButton} onPress={onPressHoroscope}>
                  <Text style={detailsText}>Check Horoscope Match</Text>
                </TouchableOpacity>
              ) : null
            ) : (
              <Text style={detailsText}>
                {rightDetails[index].text || "Not provided"}
              </Text>
            )}
          </View>
        )}
      </View>
    ));
  };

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

      const { error } = await addBlockReason(item?.profile?.id,reportDescription, reason!);
      if (error) {
        console.log("Error in updating block reason", error);
      } else {
        onCloseReport();
        toast.show("User Reported Successfully", {
          type: "success",
        });
      }
    } catch (error) {
      console.error(error);
    }
  };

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
            setReportDescription("Harassment or Inappropriate behavior");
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
            setReportDescription("Fake profiles or misrepresentation");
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
  return (
    <>
      <GestureHandlerRootView>
        <GestureDetector gesture={pan}>
          <Animated.View style={[animatedStyles, modalContainer]}>
            {isLoading ? (
              <View
                style={{
                  flex: 1,
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <ActivityIndicator size="large" color={Colors.primary1000} />
              </View>
            ) : (
              <View style={modalWrapper}>
                <View>
                  <Animated.View
                    style={[likeActionWrapper, likeAnimatedStyles]}
                  >
                    <Text style={likeActionEmoji}>🤩</Text>
                    <Text style={likeActionText}>Like</Text>
                  </Animated.View>
                  <Animated.View
                    style={[dislikeActionWrapper, dislikeAnimatedStyles]}
                  >
                    <Text style={likeActionEmoji}>🙃</Text>
                    <Text style={likeActionText}>Dislike</Text>
                  </Animated.View>
                  <View>
                    <TouchableOpacity
                      style={{
                        position: "absolute",
                        top: 10,
                        right: 10,
                        zIndex: 2,
                        backgroundColor: Colors.primary000,
                        borderRadius: 20,
                        padding: 8,
                      }}
                      onPress={() => setBlockModalVisible(true)}
                    >
                      <IconF
                        name="alert-circle"
                        size={20}
                        color={Colors.primary300}
                      />
                    </TouchableOpacity>

                    <Image
                      style={imageContainer}
                      resizeMode="cover"
                      source={{
                        uri: uploadPictures[uploadPictures.length - 1]?.blobUrl,
                      }}
                    />

                    {item?.profile?.isImageBlur && (
                      <View
                        style={{
                          ...imageContainer,
                          position: "absolute",
                          top: 0,
                          left: 0,
                          bottom: 0,
                          right: 0,
                          overflow: "hidden",
                          zIndex: 1,
                          elevation: 1,
                        }}
                      >
                        <BlurView
                          style={{ flex: 1 }}
                          overlayColor="rgba(0, 0, 0, 0)"
                          //blurType="light" // Options: 'light', 'dark', 'xlight'
                          blurAmount={18} // Adjust the amount of blur
                        />
                      </View>
                    )}
                    <View style={[imageContentContainer]}>
                      <View style={{ flexDirection: "column" }}>
                        <Text style={contentTitleText}>
                          {item.profile.displayName}
                        </Text>
                        <View>
                          <Text style={subContentText}>
                            Profile Completion -{" "}
                            {item.profile.profilePercentage}%
                          </Text>
                        </View>
                      </View>
                      <View>
                        <TouchableOpacity
                          style={percentageWrapper}
                          onPress={() => onPressViewMore(uploadPictures)}
                        >
                          <Text style={percentageText}>View More</Text>
                        </TouchableOpacity>
                      </View>
                    </View>
                  </View>
                </View>
                <View style={descriptionWrapper}>
                  <View style={{ flexDirection: "row" }}>
                    <Text>👋</Text>
                    <Text
                      numberOfLines={2}
                      ellipsizeMode="tail"
                      style={descriptionText}
                    >
                      {item.profile.bio}
                    </Text>
                  </View>
                </View>
                <View style={{ alignSelf: "center" }}>
                  {/* <View style={detailRowWrapper}>
                  <View style={detailRowInnerWrapperLeft}>
                    <IconI
                      name="shield-checkmark-outline"
                      size={18}
                      color={Colors.primary600}
                    />
                    <Text style={detailsText}>Phone, Email</Text>
                  </View>
                  <View style={detailRowInnerWrapperRight}>
                    <IconI
                      name="briefcase-outline"
                      size={18}
                      color={Colors.primary600}
                    />
                    <Text style={detailsText}>{item.profile.career}</Text>
                  </View>
                </View>
                <View style={detailRowWrapper}>
                  <View style={detailRowInnerWrapperLeft}>
                    <IconI
                      name="location-outline"
                      size={18}
                      color={Colors.primary600}
                    />
                    <Text style={detailsText}>Jaffna, SL</Text>
                  </View>
                  <View style={detailRowInnerWrapperRight}>
                    <IconI
                      name="heart-half-outline"
                      size={18}
                      color={Colors.primary600}
                    />
                    <Text style={detailsText}>Single</Text>
                  </View>
                </View>
                <View style={detailRowWrapper}>
                  <View style={detailRowInnerWrapperLeft}>
                    <IconMC
                      name="cake-variant-outline"
                      size={18}
                      color={Colors.primary600}
                    />
                    <Text style={detailsText}>
                      {calculateAge(item.profile.dateOfBirth)}yrs
                    </Text>
                  </View>
                  <View style={detailRowInnerWrapperRight}>
                    <IconMC
                      name="arrow-up-down"
                      size={18}
                      color={Colors.primary600}
                    />
                    <Text style={detailsText}>{item.profile.height}cm</Text>
                  </View>
                </View>
                <View style={detailRowWrapper}>
                  <View
                    style={{
                      flexDirection: "row",
                    }}
                  >
                    <IconI
                      name="star-half-outline"
                      size={18}
                      style={{ paddingTop: 5 }}
                      color={Colors.primary600}
                    />
                    <TouchableOpacity
                      style={textButton}
                      onPress={onPressHoroscope}
                    >
                      <Text style={detailsText}>Check Horoscope Match</Text>
                    </TouchableOpacity>
                  </View>
                </View> */}
                  <ProfileDetailRow />
                </View>
              </View>
            )}
          </Animated.View>
        </GestureDetector>
      </GestureHandlerRootView>

      {!hideEmoji && (
        <View
          style={{
            marginTop: "5%",
            alignSelf: "center",
            // backgroundColor: "blue",
          }}
        >
          <View style={actionWrapper}>
            <TouchableOpacity
              style={actionContainer}
              onPress={() => {
                runOnJS(createInteraction)(InteractionType.SUPER_DISLIKE);
                runOnJS(onSwipe)();
              }}
            >
              <Text style={emojiText}>🥴</Text>
              <Text style={actionText}>Super Dislike</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => {
                runOnJS(createInteraction)(InteractionType.SUPER_LIKE);
                runOnJS(onSwipe)();
              }}
              style={[actionContainer, { paddingLeft: 30 }]}
            >
              <Text style={emojiText}>😍</Text>
              <Text style={actionText}>Super Like</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
      <WarningModal
        visible={blockModalVisible}
        hideModal={onCloseReport}
        // onPressButton={() => {
        //   if (onReportUser) {
        //     onReportUser(item?.profile?.id, reportDescription, reason!);
        //   }
        // }}
        onPressButton={handleReportUser}
        title="Report User"
        descriptionValue="Are you sure you want to report this user? This action cannot be undone."
        buttonTitle="Report"
        buttonSize="small"
        skipTextEnabled={true}
        skipTextValue="Cancel"
        extra={reasonInputText}
        onPressSkip={onCloseReport}
        disableAutoCloseWhenButtonPressed={true}
      />
    </>
  );
};

export default MainProfilePreviewCard;
