import {
  Colors,
  FontFamily,
  FontSize,
  LineHeight,
} from "../../../../../../globalStyles";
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
  subHeading: TextStyle;
  codeFieldRoot: ViewStyle;
  cellRoot: ViewStyle;
  cellText: TextStyle;
  focusCell: ViewStyle;
  supportText: TextStyle;
  highlightedText: TextStyle;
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
    heading: {
      fontFamily: FontFamily.interRegular,
      fontWeight: "700",
      fontSize: FontSize.sizeLarge,
      lineHeight: LineHeight.lineHeightMediumLarge,
      color: Colors.primary300,
      paddingTop: 20,
    },
    subHeading: {
      paddingTop: 20,
      fontFamily: FontFamily.interRegular,
      fontWeight: "500",
      fontSize: FontSize.sizeMedium,
      lineHeight: LineHeight.lineHeightSmall,
      color: Colors.primary300,
    },
    codeFieldRoot: {
      width: "100%",
      marginLeft: "auto",
      marginRight: "auto",
    },
    cellRoot: {
      width: 50,
      height: 60,
      justifyContent: "center",
      alignItems: "center",
      borderBottomColor: "#ccc",
      borderBottomWidth: 1,
    },
    cellText: {
      fontFamily: FontFamily.interRegular,
      color: Colors.primary300,
      fontWeight: "400",
      fontSize: FontSize.sizeMediumLarge,
      textAlign: "center",
      lineHeight: LineHeight.lineHeightSmall,
    },
    focusCell: {
      borderBottomColor: "#007AFF",
      borderBottomWidth: 2,
    },
    supportText: {
      fontFamily: FontFamily.interRegular,
      fontSize: FontSize.sizeXS,
      color: Colors.primary300,
      fontWeight: "200",
      lineHeight: LineHeight.lineHeightSmall,
      paddingTop: 20,
    },
    highlightedText: {
      fontFamily: FontFamily.interRegular,
      fontSize: FontSize.sizeXS,
      color: Colors.primary300,
      fontWeight: "700",
      lineHeight: LineHeight.lineHeightSmall,
      textDecorationLine: "underline",
      alignSelf: "center",
      paddingTop: 20,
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
    },
  });
