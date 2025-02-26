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
  headingWrapper: ViewStyle;
  footerView: ViewStyle;
  navigationText: TextStyle;
  iconView: ViewStyle;
  navigationWrapper: ViewStyle;
  contentIconView: ViewStyle;
  contentPointsWrapper: ViewStyle;
  contentPoint: ViewStyle;
  contentText: TextStyle;
  skipText: TextStyle;
  addImageIconView: ViewStyle;
  addImageIconWrapper: ViewStyle;
  addImageWrapper: ViewStyle;
  addImageInnerWrapper: ViewStyle;
}

export default (): Styles =>
  StyleSheet.create({
    container: {
      backgroundColor: Colors.primary900,
      flex: 1,
      paddingTop: Platform.OS === "ios" ? "14%" : "10%",
      paddingBottom: "10%",
      paddingHorizontal: "5%",
      flexDirection: "column",
      justifyContent: "space-between",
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
      // flex: 1,
      // marginHorizontal: 5,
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
      fontSize: FontSize.sizeMedium,
      color: Colors.primary300,
      fontWeight: "500",
      lineHeight: LineHeight.lineHeightSmall,
      paddingTop: 20,
    },
    footerView: {
      bottom: 0,
      position: "absolute",
      width: "100%",
      alignSelf: "center",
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
      // flex: 1,
      // paddingTop: 10,
    },
    contentIconView: {
      alignSelf: "center",
      justifyContent: "center",
    },
    contentPointsWrapper: {
      flex: 1,
      paddingTop: 20,
    },
    contentPoint: {
      flexDirection: "row",
      paddingTop: 5,
    },
    contentText: {
      fontFamily: FontFamily.interRegular,
      fontSize: FontSize.sizeXS,
      color: Colors.primary600,
      fontWeight: "300",
      lineHeight: LineHeight.lineHeightSmall,
      alignSelf: "center",
      justifyContent: "center",
      paddingLeft: 10,
      paddingRight: 20,
    },
    skipText: {
      fontFamily: FontFamily.interRegular,
      fontSize: FontSize.sizeSmall,
      color: Colors.primary1000,
      fontWeight: "600",
      lineHeight: LineHeight.lineHeightSmall,
      paddingTop: 10,
      alignSelf: "center",
    },
    addImageIconView: {
      alignSelf: "center",
      justifyContent: "center",
      padding: 10,
    },
    addImageIconWrapper: {
      borderRadius: 999,
      alignSelf: "center",
      backgroundColor: Colors.primary000,
    },
    addImageWrapper: {
      flex: 3,
      justifyContent: "center",
      paddingBottom: 30,
    },
    addImageInnerWrapper: {
      borderColor: Colors.primary400,
      borderWidth: 1,
      borderRadius: 10,
      borderStyle: "dashed",
      paddingVertical: 100,
      marginHorizontal: 60,
      backgroundColor: Colors.primary200,
    },
  });
