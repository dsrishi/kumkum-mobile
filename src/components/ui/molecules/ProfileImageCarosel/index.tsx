import {
  Animated,
  Dimensions,
  ImageBackground,
  ScrollView,
  Text,
  View,
} from "react-native";
import { FC, useRef } from "react";

import { Colors } from "../../../../../globalStyles";
import { ProfilePictureType } from "../../../../dataTypes";
import { SafeAreaView } from "react-native-safe-area-context";
import styles from "./styles";

interface Props {
  profileImages: ProfilePictureType[];
}

const ProfileImageCarousel: FC<Props> = ({ profileImages }) => {
  const {
    container,
    scrollContainer,
    imageWrapper,
    card,
    indicatorContainer,
    normalDot,
  } = styles();

  const scrollX = useRef(new Animated.Value(0)).current;
  const windowWidth = Dimensions.get("screen").width;

  // const images: { imageUri: string }[] = [
  //   {
  //     imageUri: require("../../../../assets/profile_card_preview.png"),
  //   },
  //   {
  //     imageUri: require("../../../../assets/profile_card_preview.png"),
  //   },
  //   {
  //     imageUri: require("../../../../assets/profile_card_preview.png"),
  //   },
  // ];

  return (
    <SafeAreaView style={container}>
      <View style={scrollContainer}>
        <ScrollView
          horizontal={true}
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          onScroll={Animated.event(
            [
              {
                nativeEvent: {
                  contentOffset: {
                    x: scrollX,
                  },
                },
              },
            ],
            { useNativeDriver: false }
          )}
          scrollEventThrottle={1}
        >
          {profileImages.map((image, imageIndex) => {
            return (
              <View style={imageWrapper} key={imageIndex}>
                <ImageBackground
                  source={{
                    uri: image?.blobUrl,
                  }}
                  style={card}
                ></ImageBackground>
              </View>
            );
          })}
        </ScrollView>
        <View style={indicatorContainer}>
          {profileImages.map((image, imageIndex) => {
            const width = scrollX.interpolate({
              inputRange: [
                windowWidth * (imageIndex - 1),
                windowWidth * imageIndex,
                windowWidth * (imageIndex + 1),
              ],
              outputRange: [16, 80, 16],
              extrapolate: "clamp",
            });
            const backgroundColor = scrollX.interpolate({
              inputRange: [
                windowWidth * (imageIndex - 1),
                windowWidth * imageIndex,
                windowWidth * (imageIndex + 1),
              ],
              outputRange: [
                Colors.primary600,
                Colors.primary000,
                Colors.primary600,
              ],
              extrapolate: "clamp",
            });
            return (
              <Animated.View
                key={imageIndex}
                style={[normalDot, { width, backgroundColor }]}
              />
            );
          })}
        </View>
      </View>
    </SafeAreaView>
  );
};

export default ProfileImageCarousel;
