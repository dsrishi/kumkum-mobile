import {
  Animated,
  Dimensions,
  ImageBackground,
  ScrollView,
  Text,
  View,
} from "react-native";
import { FC, useEffect, useRef, useState } from "react";

import { Colors } from "../../../../../globalStyles";
import { SafeAreaView } from "react-native-safe-area-context";
import styles from "./styles";

const ImageCarousel: FC = () => {
  const {
    container,
    scrollContainer,
    imageWrapper,
    card,
    textContainer,
    infoTextHeading,
    indicatorContainer,
    normalDot,
    infoText,
  } = styles();

  const scrollX = useRef(new Animated.Value(0)).current;
  const windowWidth = Dimensions.get("screen").width;
  const scrollViewRef = useRef<ScrollView>(null);
  const [currentIndex, setCurrentIndex] = useState<number>(0);

  const images: { imageUri: string; heading: string; description: string }[] = [
    {
      imageUri: require("../../../../assets/carouselimages/image-1.png"),
      heading: "We keep the bots out!",
      description:
        "We have a thorough verification process to ensure real connections.",
    },
    {
      imageUri: require("../../../../assets/carouselimages/image-2.png"),
      heading: "Find Your Tribe.",
      description:
        "We connect you with people who share your interests for deeper connections.",
    },
    {
      imageUri: require("../../../../assets/carouselimages/image-3.png"),
      heading: "Unlock exclusive features!",
      description:
        "Sign up today and enjoy the first month of premium benefits on us.",
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (scrollViewRef.current) {
      scrollViewRef.current.scrollTo({
        x: currentIndex * (windowWidth - 40),
        animated: true,
      });
    }
  }, [currentIndex, windowWidth]);

  return (
    <SafeAreaView style={container}>
      <View style={scrollContainer}>
        <ScrollView
          horizontal={true}
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          ref={scrollViewRef}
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
          {images.map((image, imageIndex) => {
            return (
              <View style={imageWrapper} key={imageIndex}>
                <ImageBackground source={{ uri: image.imageUri }} style={card}>
                  <View style={textContainer}>
                    <Text style={infoTextHeading}>{image.heading}</Text>
                    <Text style={infoText}>{image.description}</Text>
                  </View>
                </ImageBackground>
              </View>
            );
          })}
        </ScrollView>
        <View style={indicatorContainer}>
          {images.map((image, imageIndex) => {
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

export default ImageCarousel;
