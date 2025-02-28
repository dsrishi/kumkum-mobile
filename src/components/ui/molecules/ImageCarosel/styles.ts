import {
  Colors,
  FontFamily,
  FontSize,
  LineHeight,
} from "../../../../../globalStyles";
import {
  Dimensions,
  ImageStyle,
  StyleSheet,
  TextStyle,
  ViewStyle,
} from "react-native";

interface Styles {
  container: ViewStyle;
  scrollContainer: ViewStyle;
  imageWrapper: ViewStyle;
  card: ImageStyle;
  textContainer: ViewStyle;
  normalDot: ViewStyle;
  indicatorContainer: ViewStyle;
  infoTextHeading: TextStyle;
  infoText: TextStyle;
}

export default (): Styles =>
  StyleSheet.create({
    container: {
      flex: 1,
    },
    scrollContainer: {
      height: Dimensions.get("screen").height * 0.68,
      alignItems: "center",
      justifyContent: "center",
    },
    imageWrapper: {
      height: Dimensions.get("screen").height * 0.65,
      justifyContent: "center",
    },
    card: {
      flex: 1,
      width: Dimensions.get("screen").width - 40,
      marginVertical: 4,
      overflow: "hidden",
      alignItems: "center",
      justifyContent: "center",
      borderRadius: 20,
    },
    textContainer: {
      borderRadius: 5,
      position: "absolute",
      paddingRight: 20,
      left: 20,
      bottom: 30,
    },
    infoTextHeading: {
      fontFamily: FontFamily.interRegular,
      color: Colors.primary300,
      lineHeight: LineHeight.lineHeightMedium,
      fontSize: FontSize.sizeMediumLarge,
      fontWeight: "700",
    },
    infoText: {
      fontFamily: FontFamily.interRegular,
      fontWeight: "400",
      fontSize: FontSize.sizeSmall,
      lineHeight: LineHeight.lineHeightSmall,
      color: Colors.primary300,
    },
    normalDot: {
      height: 4,
      width: 8,
      borderRadius: 4,
      backgroundColor: "silver",
      marginHorizontal: 4,
    },
    indicatorContainer: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
    },
  });
