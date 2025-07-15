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
  heading: TextStyle;
  socialLoginSection: ViewStyle;
  dividerWrapper: ViewStyle;
  filterDivider: ViewStyle;
  orText: TextStyle;
  inputWrapper: ViewStyle;
  forgotPasswordText: TextStyle;
  dontHaveAccountTextWrapper: ViewStyle;
  signUpText: TextStyle;
  activityIndicator: ViewStyle;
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
    heading: {
      fontFamily: FontFamily.interRegular,
      fontWeight: "700",
      fontSize: FontSize.sizeLarge,
      lineHeight: LineHeight.lineHeightMediumLarge,
      color: Colors.primary300,
    },
    socialLoginSection: {
      marginTop: 50,
    },
    dividerWrapper: {
      marginTop: 20,
      flexDirection: "row",
    },
    filterDivider: {
      height: 1,
      backgroundColor: Colors.primary100,
      width: "45%",
      alignSelf: "center",
      justifyContent: "center",
    },
    orText: {
      fontFamily: FontFamily.interRegular,
      fontWeight: "400",
      fontSize: FontSize.sizeXS,
      lineHeight: LineHeight.lineHeightXS,
      color: Colors.primary100,
      paddingHorizontal: 10,
    },
    inputWrapper: {
      marginBottom: 20,
    },
    forgotPasswordText: {
      fontFamily: FontFamily.interRegular,
      fontSize: FontSize.sizeXS,
      color: Colors.primary300,
      textAlign: "center",
      fontWeight: "200",
      lineHeight: LineHeight.lineHeightMediumLarge,
      marginTop: 15,
    },
    dontHaveAccountTextWrapper: {
      flexDirection: "row",
      justifyContent: "center",
      marginTop: 10,
    },
    signUpText: {
      fontFamily: FontFamily.interRegular,
      fontSize: FontSize.sizeXS,
      color: Colors.primary300,
      fontWeight: "400",
      textAlign: "center",
      marginTop: 15,
      lineHeight: LineHeight.lineHeightMedium,
      textDecorationLine: "underline",
    },
    activityIndicator: {
      alignSelf: "center",
      justifyContent: "center",
      flex: 1,
    },
  });
