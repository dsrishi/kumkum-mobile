import Animated, {
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from "react-native-reanimated";
import { Dimensions, Image, TouchableOpacity, View } from "react-native";
import { Gesture, GestureDetector } from "react-native-gesture-handler";

import { Colors } from "../../../../../globalStyles";
import { FC } from "react";
import IconI from "react-native-vector-icons/Ionicons";
import IconMC from "react-native-vector-icons/MaterialCommunityIcons";
import IconO from "react-native-vector-icons/Octicons";
import { Text } from "react-native-paper";
import styles from "./styles";

interface Props {
  item: string;
  onSwipe: () => void;
  onPressCard: () => void;
}

const MainProfilePreviewCard: FC<Props> = ({ item, onSwipe, onPressCard }) => {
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
        console.log("Swiped to top right corner");
        opacity.value = withTiming(0, { duration: 300 }, () => {
          runOnJS(onSwipe)();
        });
      } else if (isSwipeToBottomLeft(dx, dy)) {
        console.log("Swiped to bottom left corner");
        opacity.value = withTiming(0, { duration: 300 }, () => {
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
  } = styles(width, height);
  return (
    <GestureDetector gesture={pan}>
      <Animated.View style={[animatedStyles, modalContainer]}>
        <TouchableOpacity style={modalWrapper} onPress={onPressCard}>
          <View style={{ flex: 1 }}>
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
            <View style={{ flex: 1 }}>
              <Image
                style={imageContainer}
                source={require("../../../../assets/profile_card_preview.png")}
              />
            </View>
            <View style={imageContentContainer}>
              <View style={{ flexDirection: "column" }}>
                <Text style={contentTitleText}>{item}</Text>
                <View style={{ flexDirection: "row" }}>
                  <IconO
                    name="dot-fill"
                    size={20}
                    color={Colors.secondary000}
                  />
                  <Text style={subContentText}>Last seen Today</Text>
                </View>
              </View>
              <View>
                <View style={percentageWrapper}>
                  <Text style={percentageText}>34%</Text>
                </View>
              </View>
            </View>
          </View>
          <View style={descriptionWrapper}>
            <View style={{ flexDirection: "row" }}>
              <Text>👋</Text>
              <Text style={descriptionText}>
                Bookworm by day, karaoke champion by night. Looking for someone
                who can appreciate both my quiet side and my love for belting
                out a good tune!
              </Text>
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
                <Text style={detailsText}>Software Engineer</Text>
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
                <Text style={detailsText}>31yrs</Text>
              </View>
              <View style={detailRowInnerWrapperRight}>
                <IconMC
                  name="arrow-up-down"
                  size={18}
                  color={Colors.primary600}
                />
                <Text style={detailsText}>154cm</Text>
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
                <TouchableOpacity style={textButton}>
                  <Text style={detailsText}>View Horoscope</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </TouchableOpacity>
      </Animated.View>
    </GestureDetector>
  );
};

export default MainProfilePreviewCard;
