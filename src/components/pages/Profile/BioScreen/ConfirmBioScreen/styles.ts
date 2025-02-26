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
  headingWrapper: ViewStyle;
  footerView: ViewStyle;
  navigationText: TextStyle;
  iconView: ViewStyle;
  navigationWrapper: ViewStyle;
  contentText: TextStyle;
  skipText: TextStyle;
  addImageWrapper: ViewStyle;
  addImageInnerWrapper: ViewStyle;
  maxWordCountText: TextStyle;
  aiButtonWrapper: ViewStyle;
  hoverInfoWrapper: ViewStyle;
  hoverInfoText: TextStyle;
  hoverInfoIconWrapper: ViewStyle;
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
      // marginBottom: 20,
    },
    heading: {
      fontFamily: FontFamily.interRegular,
      fontWeight: "700",
      fontSize: FontSize.sizeLarge,
      lineHeight: LineHeight.lineHeightMediumLarge,
      color: Colors.primary300,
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
      flex: 2,
      paddingTop: 10,
    },
    contentText: {
      fontFamily: FontFamily.interRegular,
      fontSize: FontSize.sizeXS,
      color: Colors.primary600,
      fontWeight: "300",
      lineHeight: LineHeight.lineHeightSmall,
      alignSelf: "center",
      justifyContent: "center",
      paddingRight: 20,
      paddingVertical: 10,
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
    addImageWrapper: {
      flexDirection: "column",
      justifyContent: "center",
      paddingBottom: 20,
      borderColor: Colors.primary400,
      borderWidth: 1,
      borderRadius: 10,
      borderStyle: "dashed",
      width: "100%",
      minHeight: Platform.OS === "ios" ? "25%" : "40%",
      backgroundColor: Colors.primary200,
      padding: 10,
    },
    addImageInnerWrapper: {
      alignSelf: "center",
      width: "95%",
      minHeight: 200,
      color: Colors.primary300,
      padding: 10,
    },
    maxWordCountText: {
      fontFamily: FontFamily.interRegular,
      fontSize: FontSize.sizeSmall,
      color: Colors.primary600,
      fontWeight: "200",
      lineHeight: LineHeight.lineHeightSmall,
      flexDirection: "row",
      alignSelf: "flex-end",
      paddingRight: 20,
      paddingBottom: 30,
      bottom: 0,
      position: "absolute",
    },
    aiButtonWrapper: {
      // position: "absolute",
      // right: 15,
      // top: 5,
      backgroundColor: Colors.primary400,
      borderRadius: 12,
      // zIndex: 1,
    },
    hoverInfoWrapper: {
      marginTop: 10,
      // position: "absolute",
      flexDirection: "row",
      // zIndex: 1,
      backgroundColor: Colors.primary400,
      padding: 5,
      borderRadius: 12,
      // right: 15,
      // top: 45,
    },
    hoverInfoText: {
      fontFamily: FontFamily.interRegular,
      fontSize: FontSize.sizeSmall,
      color: Colors.primary600,
      fontWeight: "400",
      lineHeight: LineHeight.lineHeightSmall,
    },
    hoverInfoIconWrapper: {
      borderRadius: 999,
      backgroundColor: Colors.secondary100,
      marginLeft: 5,
      justifyContent: "center",
      alignSelf: "center",
    },
  });
