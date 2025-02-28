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
  subHeading: TextStyle;
  headingWrapper: ViewStyle;
  footerView: ViewStyle;
  navigationText: TextStyle;
  iconView: ViewStyle;
  navigationWrapper: ViewStyle;
  contentText: TextStyle;
  contentIconView: ViewStyle;
  nameInputSection: ViewStyle;
  displayNameInputSection: ViewStyle;
  contentPointsWrapper: ViewStyle;
  contentPoint: ViewStyle;
  displayNameInput: ViewStyle;
  radioButtonWrapper: ViewStyle;
  radioButtonItemWrapper: ViewStyle;
  radioButtonText: TextStyle;
  existNameWarningSection: ViewStyle;
}

export default (): Styles =>
  StyleSheet.create({
    container: {
      backgroundColor: Colors.primary900,
      flex: 1,
      paddingTop: Platform.OS === "ios" ? "14%" : "10%",
      paddingBottom: "10%",
      paddingHorizontal: "5%",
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
      // flex: 2,
      // marginHorizontal: 10,
    },
    heading: {
      fontFamily: FontFamily.interRegular,
      fontWeight: "700",
      fontSize: FontSize.sizeLarge,
      lineHeight: LineHeight.lineHeightMediumLarge,
      color: Colors.primary300,
      paddingRight: 10,
    },
    subHeading: {
      fontFamily: FontFamily.interRegular,
      fontSize: FontSize.sizeMedium,
      color: Colors.primary300,
      fontWeight: "400",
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
      // flex: 2,
      // paddingTop: 10,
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
    contentIconView: {
      alignSelf: "center",
      justifyContent: "center",
    },
    nameInputSection: {
      // flex: 5,
      // paddingTop: 30,
    },
    displayNameInputSection: {
      paddingTop: 20,
      flex: 6,
    },
    contentPointsWrapper: {
      paddingTop: 15,
    },
    contentPoint: {
      flexDirection: "row",
      paddingTop: 5,
    },
    displayNameInput: {
      paddingTop: 20,
      paddingBottom: 20,
    },
    radioButtonWrapper: {
      paddingTop: 20,
      paddingLeft: 40,
    },
    radioButtonItemWrapper: {
      flexDirection: "row",
      marginBottom: 10,
    },
    radioButtonText: {
      color: Colors.primary300,
      fontSize: FontSize.sizeSmall,
      fontFamily: FontFamily.interRegular,
      fontWeight: "400",
      paddingLeft: 10,
      alignSelf: "center",
    },
    existNameWarningSection: {
      flex: 7,
      paddingBottom: 60,
    },
  });
