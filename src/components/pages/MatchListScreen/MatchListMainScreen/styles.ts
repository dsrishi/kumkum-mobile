import {
  Colors,
  FontFamily,
  FontSize,
  LineHeight,
} from "../../../../../globalStyles";
import {
  ImageStyle,
  Platform,
  StyleSheet,
  TextStyle,
  ViewStyle,
} from "react-native";

interface Styles {
  container: ViewStyle;
  gradientView: ViewStyle;
  innerGradientView: ImageStyle;
  topGradientView: ViewStyle;
  headingWrapper: ViewStyle;
  heading: TextStyle;
  subHeading: TextStyle;
}

export default (): Styles =>
  StyleSheet.create({
    container: {
      backgroundColor: Colors.primary900,
      flex: 1,
      paddingTop: Platform.OS === "ios" ? "10%" : "8%",
      paddingBottom: "5%",
    },
    gradientView: {
      justifyContent: "center",
      alignItems: "center",
    },
    innerGradientView: {
      width: "100%",
      height: "100%",
    },
    topGradientView: {
      flex: 1,
      // position: "absolute",
      // top: Platform.OS === "ios" ? 90 : 50,
      width: "100%",
      // bottom: 50,
      paddingHorizontal: 20,
      flexDirection: "column",
      justifyContent: "space-between",
    },
    headingWrapper: {
      marginHorizontal: 5,
      marginTop: 10,
    },
    heading: {
      fontFamily: FontFamily.interRegular,
      fontWeight: "700",
      fontSize: FontSize.sizeLarge,
      lineHeight: LineHeight.lineHeightMediumLarge,
      color: Colors.primary300,
    },
    subHeading: {
      fontFamily: FontFamily.interRegular,
      fontWeight: "ultralight",
      fontSize: FontSize.sizeSmall,
      lineHeight: LineHeight.lineHeightSmall,
      color: Colors.primary300,
      marginRight: 10,
      marginTop: 10,
    },
  });
