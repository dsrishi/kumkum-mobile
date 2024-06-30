import { ImageStyle, StyleSheet, ViewStyle } from "react-native";

interface Styles {
  imageContainer: ViewStyle;
  image: ImageStyle;
}

export default (): Styles =>
  StyleSheet.create({
    imageContainer: {
      position: "absolute",
      top: "75%",
      left: "75%",
      justifyContent: "center",
      transform: [
        { translateX: -0.5 * (150 - 5 * 2) },
        { translateY: -0.5 * (150 - 5 * 2) },
      ],
      alignItems: "center",
    },
    image: {
      resizeMode: "cover",
    },
  });
