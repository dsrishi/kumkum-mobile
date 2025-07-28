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
  headingWrapper: ViewStyle;
  navigationText: TextStyle;
  iconView: ViewStyle;
  navigationWrapper: ViewStyle;
  optionItemWrapper: ViewStyle;
  optionText: TextStyle;
  headingContainer: ViewStyle;
  subheading: TextStyle;
  progressText: TextStyle;
  progressBar: ViewStyle;
  progressTextContainer: ViewStyle;
  redDivider: ViewStyle;
  whiteDivider: ViewStyle;
  headerRedDivider: ViewStyle;
}

export default (progressBarWidth: number, progressPadding: number): Styles =>
  StyleSheet.create({
    container: {
      backgroundColor: Colors.primary900,
      flex: 1,
      paddingTop: Platform.OS === "ios" ? "8%" : "5%",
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
    },
    headingWrapper: {
      flex: 1.5,
    },
    heading: {
      fontFamily: FontFamily.interRegular,
      fontWeight: "700",
      fontSize: FontSize.sizeLarge,
      lineHeight: LineHeight.lineHeightMediumLarge,
      color: Colors.primary300,
    },
    subheading: {
      fontFamily: FontFamily.interRegular,
      fontWeight: "500",
      fontSize: FontSize.sizeMedium,
      lineHeight: LineHeight.lineHeightSmall,
      color: Colors.primary300,
      paddingTop: 20,
    },
    navigationText: {
      fontFamily: FontFamily.interRegular,
      fontSize: FontSize.sizeSmall,
      color: Colors.primary600,
      fontWeight: "300",
      lineHeight: LineHeight.lineHeightSmall,
      // paddingTop: 20,
      textDecorationLine: "underline",
      alignSelf: "center",
    },
    iconView: {
      alignSelf: "center",
      // paddingTop: 20,
    },
    navigationWrapper: {
      flexDirection: "row",
    },
    optionItemWrapper: {
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: Colors.primary400,
      borderRadius: 10,
      padding: 5,
    },
    optionText: {
      color: Colors.primary300,
      fontFamily: FontFamily.interRegular,
      fontSize: FontSize.sizeXXS,
      textAlign: "center",
      fontWeight: "100",
      lineHeight: LineHeight.lineHeightSmall,
    },
    headingContainer: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      paddingBottom: "5%",
    },
    progressText: {
      color: Colors.primary300,
      fontFamily: FontFamily.interRegular,
      fontSize: FontSize.sizeXS,
      textAlign: "center",
      fontWeight: "700",
      lineHeight: LineHeight.lineHeightXXXS,
    },
    progressBar: {
      height: 20,
      borderRadius: 4,
      width: '100%',
      backgroundColor: Colors.primary400,
    },
    progressTextContainer: {
      position: "absolute",
      top: 24,
      left: progressPadding,
      alignItems: "center",
    },
    redDivider: {
      paddingTop: Platform.OS === "ios" ? 20 : 20,
      borderBottomWidth: 1,
      borderBottomColor: Colors.primary000,
    },
    headerRedDivider: {
      borderBottomWidth: 1,
      borderBottomColor: Colors.primary000,
    },
    whiteDivider: {
      paddingTop: 20,
      borderBottomWidth: 1,
      borderBottomColor: Colors.primary600,
    },
  });
