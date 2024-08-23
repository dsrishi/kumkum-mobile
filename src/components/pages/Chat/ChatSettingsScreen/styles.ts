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
  profileImageSection: ViewStyle;
  profileNameText: TextStyle;
  profileDetailsSection: ViewStyle;
  navigationText: TextStyle;
  iconView: ViewStyle;
  navigationWrapper: ViewStyle;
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
  });
