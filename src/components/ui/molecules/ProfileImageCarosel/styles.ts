import { Dimensions, ImageStyle, StyleSheet, ViewStyle } from "react-native";

interface Styles {
  container: ViewStyle;
  scrollContainer: ViewStyle;
  imageWrapper: ViewStyle;
  card: ImageStyle;
  normalDot: ViewStyle;
  indicatorContainer: ViewStyle;
}

export default (): Styles =>
  StyleSheet.create({
    container: {
      flex: 1,
      marginTop: -40,
    },
    scrollContainer: {
      height: Dimensions.get("screen").height * 0.48,
      width: Dimensions.get("screen").width,
      alignItems: "center",
      justifyContent: "center",
    },
    imageWrapper: {
      height: "100%",
      width: Dimensions.get("screen").width,
    },
    card: {
      flex: 1,
      height: "100%",
      width: Dimensions.get("screen").width,
      overflow: "hidden",
    },
    normalDot: {
      height: 4,
      width: 8,
      borderRadius: 4,
      backgroundColor: "silver",
      marginHorizontal: 4,
    },
    indicatorContainer: {
      position: "absolute",
      bottom: 10,
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
    },
  });
