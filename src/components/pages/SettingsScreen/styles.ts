import { Colors, FontFamily, FontSize } from "../../../../globalStyles";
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
  headingWrapper: ViewStyle;
  navigationText: TextStyle;
  iconView: ViewStyle;
  navigationWrapper: ViewStyle;
  primaryIconWrapper: ViewStyle;
  logOutText: TextStyle;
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
      top: Platform.OS === "ios" ? 50 : 50,
      width: "100%",
      paddingHorizontal: 20,
    },
    headingWrapper: {
      flex: 1,
      marginHorizontal: 5,
      marginTop: 30,
    },
    heading: {
      fontFamily: FontFamily.interRegular,
      fontWeight: "600",
      fontSize: FontSize.sizeLarge,
      lineHeight: 40,
      color: Colors.primary300,
    },
    navigationText: {
      fontFamily: FontFamily.interRegular,
      fontSize: FontSize.sizeSmall,
      color: Colors.primary600,
      fontWeight: "300",
      lineHeight: 20,
      paddingTop: 20,
      textDecorationLine: "underline",
      alignSelf: "center",
    },
    iconView: {
      alignSelf: "center",
      paddingTop: 20,
    },
    navigationWrapper: {
      flexDirection: "row",
      flex: 1,
      paddingTop: 10,
    },
    logOutText: {
      fontFamily: FontFamily.interRegular,
      fontSize: FontSize.sizeMedium,
      color: Colors.primary300,
      fontWeight: "600",
      lineHeight: 16,
    },
    primaryIconWrapper: {
      borderRadius: 12,
      backgroundColor: Colors.primary400,
      marginRight: 5,
      flex: 0.2,
      alignSelf: "center",
    },
  });
