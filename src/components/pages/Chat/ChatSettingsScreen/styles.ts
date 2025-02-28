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
  profileImageSection: ViewStyle;
  profileNameText: TextStyle;
  profileDetailsSection: ViewStyle;
  navigationText: TextStyle;
  iconView: ViewStyle;
  navigationWrapper: ViewStyle;
  profileTaskWrapper: ViewStyle;
  profileTaskHeading: TextStyle;
  profileTaskSubText: TextStyle;
  iconWrapper: ViewStyle;
  //middleProfileTaskWrapper: ViewStyle;
  profileTaskContentWrapper: ViewStyle;
  profileTaskIconWrapper: ViewStyle;
  toggleView: ViewStyle;
  chatActionWrapper: ViewStyle;
  whiteBorder: ViewStyle;
  actionText: TextStyle;
  actionIconView: ViewStyle;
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
      bottom: 10,
      paddingHorizontal: 20,
    },
    profileImageSection: {
      flex: 1,
      top: -20,
    },
    profileNameText: {
      color: Colors.primary100,
      fontFamily: FontFamily.interRegular,
      fontSize: FontSize.sizeMediumLarge,
      textAlign: "center",
      fontWeight: "700",
    },
    profileDetailsSection: {
      flex: 2,
      marginTop: 20,
    },
    navigationText: {
      fontFamily: FontFamily.interRegular,
      fontSize: FontSize.sizeSmall,
      color: Colors.primary600,
      fontWeight: "300",
      lineHeight: LineHeight.lineHeightSmall,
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
      marginBottom: 10,
    },
    profileTaskWrapper: {
      flexDirection: "row",
      paddingVertical: 10,
      flex: 1,
      borderBottomWidth: 0.6,
      borderColor: Colors.primary600,
    },
    profileTaskHeading: {
      color: Colors.primary100,
      fontFamily: FontFamily.interRegular,
      fontSize: FontSize.sizeSmall,
      fontWeight: "600",
      lineHeight: LineHeight.lineHeightSmall,
    },
    profileTaskSubText: {
      color: Colors.primary600,
      fontFamily: FontFamily.interRegular,
      fontSize: FontSize.sizeXS,
      fontWeight: "200",
      lineHeight: LineHeight.lineHeightSmall,
      paddingRight: 40,
    },
    iconWrapper: {
      backgroundColor: Colors.primary400,
      borderRadius: 16,
      padding: 10,
      alignSelf: "center",
      justifyContent: "center",
    },
    profileTaskContentWrapper: {
      flex: 0.8,
    },
    profileTaskIconWrapper: {
      flex: 0.2,
      alignSelf: "center",
      justifyContent: "center",
    },
    toggleView: {
      transform: [
        { scaleX: Platform.OS === "ios" ? 0.6 : 1 },
        { scaleY: Platform.OS === "ios" ? 0.6 : 1 },
      ],
      borderColor: Colors.primary600,
      borderWidth: 1,
      borderRadius: 15,
    },
    chatActionWrapper: {
      flexDirection: "row",
      paddingVertical: 15,
      alignSelf: "center",
    },
    whiteBorder: {
      borderBottomWidth: 0.6,
      borderColor: Colors.primary400,
    },
    actionText: {
      color: Colors.secondary300,
      fontFamily: FontFamily.interRegular,
      fontSize: FontSize.sizeSmall,
      fontWeight: "400",
      lineHeight: LineHeight.lineHeightSmall,
    },
    actionIconView: {
      alignSelf: "center",
      paddingRight: 10,
    },
  });
