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
  contentIconView: ViewStyle;
  contentPointsWrapper: ViewStyle;
  contentPoint: ViewStyle;
  contentText: TextStyle;
  skipText: TextStyle;
  dropdown: ViewStyle;
  icon: TextStyle;
  placeholderStyle: TextStyle;
  selectedTextStyle: TextStyle;
  iconStyle: ImageStyle;
  inputSearchStyle: TextStyle;
  dropDownContainer: ViewStyle;
  dropDownText: TextStyle;
  inputWrapper: ViewStyle;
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
      // bottom: 0,
      // position: "absolute",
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
      flex: 1,
      paddingTop: 10,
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
    dropdown: {
      height: 50,
      borderRadius: 8,
      borderBottomWidth: 1,
      borderColor: Colors.primary400,
      color: Colors.primary300,
    },
    icon: {
      marginRight: 5,
    },
    placeholderStyle: {
      fontFamily: FontFamily.interRegular,
      fontSize: FontSize.sizeSmall,
      color: Colors.primary600,
      fontWeight: "300",
      lineHeight: LineHeight.lineHeightXS,
      paddingLeft: 10,
    },
    selectedTextStyle: {
      fontFamily: FontFamily.interRegular,
      fontSize: FontSize.sizeSmall,
      color: Colors.primary600,
      fontWeight: "300",
      lineHeight: LineHeight.lineHeightXS,
      paddingLeft: 20,
    },
    iconStyle: {
      width: 20,
      height: 20,
    },
    inputSearchStyle: {
      height: 40,
      fontSize: 16,
      borderRadius: 8,
      color: Colors.kPrimary000,
    },
    dropDownContainer: {
      backgroundColor: Colors.primary900,
      borderRadius: 8,
      borderColor: Colors.primary400,
      borderWidth: 0.5,
      maxHeight: 200,
    },
    dropDownText: {
      fontFamily: FontFamily.interRegular,
      fontSize: FontSize.sizeSmall,
      color: Colors.primary500,
      fontWeight: "300",
      lineHeight: LineHeight.lineHeightSmall,
    },
    inputWrapper: {
      marginBottom: 20,
      paddingTop: 10,
    },
  });
