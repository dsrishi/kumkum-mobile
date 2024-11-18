import { Colors, FontFamily, FontSize } from "../../../../../globalStyles";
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
      position: "absolute",
      top: Platform.OS === "ios" ? 90 : 50,
      width: "100%",
      bottom: 50,
      paddingHorizontal: 20,
    },
    headingWrapper: {
      flex: 1,
      marginHorizontal: 5,
      marginTop: 10,
    },
    heading: {
      fontFamily: FontFamily.interRegular,
      fontWeight: "600",
      fontSize: FontSize.sizeLarge,
      lineHeight: 40,
      color: Colors.primary300,
    },
    subHeading: {
      fontFamily: FontFamily.interRegular,
      fontWeight: "300",
      fontSize: FontSize.sizeXS,
      lineHeight: 16,
      color: Colors.primary300,
      marginRight: 10,
      marginTop: 10,
    },
  });
