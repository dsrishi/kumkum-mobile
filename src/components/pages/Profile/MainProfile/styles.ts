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
  warningTextView: ViewStyle;
  warningText: TextStyle;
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
      paddingBottom: "3%",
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
    profileImageSection: {},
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
    warningTextView: {
      flexDirection: "row",
      justifyContent: "center",
      paddingHorizontal: 10,
      paddingVertical: 5,
      backgroundColor: Colors.primary400,
      borderColor: Colors.primary000,
      borderWidth: 1,
      borderStyle: "dashed",
      borderRadius: 12,
    },
    warningText: {
      color: Colors.primary300,
      fontFamily: FontFamily.interRegular,
      fontSize: FontSize.sizeXXS,
      lineHeight: LineHeight.lineHeightXS,
      fontWeight: "400",
      paddingLeft: 5,
    },
  });
