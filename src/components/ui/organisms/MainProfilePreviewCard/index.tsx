import Animated, {
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from "react-native-reanimated";
import { Dimensions, Image, TouchableOpacity, View } from "react-native";
import { FC, useEffect, useState } from "react";
import {
  Gesture,
  GestureDetector,
  GestureHandlerRootView,
  ScrollView,
} from "react-native-gesture-handler";
import {
  MatchProfileDataType,
  ProfilePictureType,
} from "../../../../dataTypes";

import { CREATE_INTERACTION } from "../../../../graphQl/MatchQueries/createInteraction";
import { Colors } from "../../../../../globalStyles";
import IconI from "react-native-vector-icons/Ionicons";
import IconMC from "react-native-vector-icons/MaterialCommunityIcons";
import IconO from "react-native-vector-icons/Octicons";
import { InteractionType } from "../../../../constants";
import React from "react";
import { Text } from "react-native-paper";
import { calculateAge } from "../../../../helpers/Utils/Utils";
import { getProfilePictureById } from "../../../../services/ProfileServices/ProfileService";
import styles from "./styles";
import useGqlMutation from "../../../../graphQl/useGqlMutations";
import { BlurView } from "@react-native-community/blur";

interface Props {
  item: MatchProfileDataType;
  onSwipe: () => void;
  onPressHoroscope: () => void;
  onPressViewMore: () => void;
  navigateToMatchScreen: (partnerId: string, percentage: number) => void;
}

const MainProfilePreviewCard: FC<Props> = ({
  item,
  onSwipe,
  onPressHoroscope,
  onPressViewMore,
  navigateToMatchScreen,
}) => {
  const [uploadPictures, setUploadPictures] = useState<ProfilePictureType[]>(
    []
  );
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

  const translationX = useSharedValue(0);
  const translationY = useSharedValue(0);
  const prevTranslationX = useSharedValue(0);
  const prevTranslationY = useSharedValue(0);
  const rotation = useSharedValue(0);
  const opacity = useSharedValue(1);
  const likeOpacity = useSharedValue(0);
  const dislikeOpacity = useSharedValue(0);

  const animatedStyles = useAnimatedStyle(() => ({
    transform: [
      { translateX: translationX.value },
      { translateY: translationY.value },
      { rotate: `${rotation.value}deg` },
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
            console.log("message : ",res.data.createInteraction.data.message);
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
    .onUpdate((event) => {
      const maxTranslateX = width / 2 - 50;
      const maxTranslateY = height / 2 - 50;

      // Check for swipe up and swipe to top left gestures
      if (
        isSwipeUp(event.translationX, event.translationY) ||
        isSwipeToTopLeft(event.translationX, event.translationY)
      ) {
        // Block the gesture by resetting the translation values
        translationX.value = prevTranslationX.value;
        translationY.value = prevTranslationY.value;
        return;
      }

      translationX.value = withSpring(
        clamp(event.translationX, -maxTranslateX, maxTranslateX)
      );
      translationY.value = withSpring(
        clamp(event.translationY, -maxTranslateY, maxTranslateY)
      );
      // Rotate the card based on swipe progress
      if (isSwipeToTopRight(event.translationX, event.translationY)) {
        rotation.value = (-event.translationX / maxTranslateX) * 45; // Rotate clockwise
        likeOpacity.value = withSpring(
          clamp(event.translationX / maxTranslateX, 0, 1)
        );
      } else if (isSwipeToBottomLeft(event.translationX, event.translationY)) {
        rotation.value = (event.translationX / maxTranslateX) * 45; // Rotate counterclockwise
        dislikeOpacity.value = withSpring(
          clamp(-event.translationX / maxTranslateX, 0, 1)
        );
      }
    })
    .onEnd((event) => {
      const dx = event.translationX;
      const dy = event.translationY;

      if (isSwipeToTopRight(dx, dy)) {
        opacity.value = withTiming(0, { duration: 300 }, () => {
          runOnJS(createInteraction)(InteractionType.LIKE);
          runOnJS(onSwipe)();
        });
      } else if (isSwipeToBottomLeft(dx, dy)) {
        opacity.value = withTiming(0, { duration: 300 }, () => {
          runOnJS(createInteraction)(InteractionType.DISLIKE);
          runOnJS(onSwipe)();
        });
      } else if (isSwipeUp(dx, dy) || isSwipeToTopLeft(dx, dy)) {
        relocateTo(0, 0);
        translationX.value = withSpring(0);
        translationY.value = withSpring(0);
        rotation.value = withSpring(0);
        likeOpacity.value = withTiming(0, { duration: 300 });
        dislikeOpacity.value = withTiming(0, { duration: 300 });
      } else {
        relocateTo(0, 0); // Relocate to the center of the screen
        translationX.value = withSpring(0);
        translationY.value = withSpring(0);
        rotation.value = withSpring(0);
        likeOpacity.value = withTiming(0, { duration: 300 });
        dislikeOpacity.value = withTiming(0, { duration: 300 });
      }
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
  return (
    <>
      <GestureHandlerRootView>
        <GestureDetector gesture={pan}>
          <Animated.View style={[animatedStyles, modalContainer]}>
            <View style={modalWrapper}>
              <View>
                <Animated.View style={[likeActionWrapper, likeAnimatedStyles]}>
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
                  <Image
                    style={imageContainer}
                    source={{
                      uri: uploadPictures[uploadPictures.length - 1]?.blobUrl,
                    }}
                  />

                 {item?.profile?.isImageBlur && <View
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
                  </View>}
                  <View style={imageContentContainer}>
                    <View style={{ flexDirection: "column" }}>
                      <Text style={contentTitleText}>
                        {item.profile.displayName}
                      </Text>
                      <View>
                        <Text style={subContentText}>
                          Profile Completion - {item.profile.profilePercentage}%
                        </Text>
                      </View>
                    </View>
                    <View>
                      <TouchableOpacity
                        style={percentageWrapper}
                        onPress={onPressViewMore}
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
                  <Text style={descriptionText}>{item.profile.bio}</Text>
                </View>
              </View>
              <View style={{ alignSelf: "center" }}>
                <View style={detailRowWrapper}>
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
                </View>
              </View>
            </View>
          </Animated.View>
        </GestureDetector>
      </GestureHandlerRootView>
      <View
        style={{
          marginTop: -10,
          marginBottom: 10,
          alignSelf: "center",
        }}
      >
        <View style={actionWrapper}>
          <TouchableOpacity style={actionContainer} onPress={() => {
             runOnJS(createInteraction)(InteractionType.SUPER_DISLIKE);
             runOnJS(onSwipe)();
          }}>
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
    </>
  );
};

export default MainProfilePreviewCard;
