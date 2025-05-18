import {
  ImageStyle,
  Platform,
  StyleSheet,
  TextStyle,
  ViewStyle,
} from "react-native";
import {
  Colors,
  FontFamily,
  FontSize,
  LineHeight,
} from "../../../../globalStyles";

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
  navigationWrapper: ViewStyle;
  iconView: ViewStyle;
  navigationText: TextStyle;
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
      paddingHorizontal: 20,
      bottom: 30,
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
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      gap: 5,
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
    navigationWrapper: {
      flexDirection: "row",
      marginBottom: 10,
    },
    iconView: {
      alignSelf: "center",
      paddingTop: 5,
    },
    navigationText: {
      fontFamily: FontFamily.interRegular,
      fontSize: FontSize.sizeSmall,
      color: Colors.primary600,
      fontWeight: "300",
      lineHeight: LineHeight.lineHeightSmall,
      paddingTop: 5,
      textDecorationLine: "underline",
      alignSelf: "center",
    },
  });
