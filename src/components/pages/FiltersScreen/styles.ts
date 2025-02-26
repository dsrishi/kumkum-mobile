import {
  Colors,
  FontFamily,
  FontSize,
  LineHeight,
} from "../../../../globalStyles";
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
  headingWrapper: ViewStyle;
  headingText: TextStyle;
  subTitle: TextStyle;
  contentView: ViewStyle;
  contentText: TextStyle;
  footerView: ViewStyle;
  skipText: TextStyle;
  navigationText: TextStyle;
  iconView: ViewStyle;
  navigationWrapper: ViewStyle;
  toggleView: ViewStyle;
  dropdown: ViewStyle;
  placeholderStyle: TextStyle;
  selectedTextStyle: TextStyle;
  iconStyle: ImageStyle;
  inputSearchStyle: TextStyle;
  dropDownContainer: ViewStyle;
  dropDownText: TextStyle;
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
      top: Platform.OS === "ios" ? 80 : 50,
      width: "100%",
      bottom: 50,
      paddingHorizontal: 20,
    },
    headingWrapper: {
      marginBottom: 20,
    },
    headingText: {
      color: Colors.primary300,
      fontFamily: FontFamily.interRegular,
      fontSize: FontSize.sizeMediumLarge,
      lineHeight: LineHeight.lineHeightMediumLarge,
      fontWeight: "700",
    },
    subTitle: {
      color: Colors.primary300,
      fontFamily: FontFamily.interRegular,
      fontSize: FontSize.sizeSmall,
      lineHeight: LineHeight.lineHeightSmall,
      fontWeight: "600",
      marginBottom: 5,
    },
    contentView: {
      marginTop: 15,
    },
    contentText: {
      color: Colors.primary300,
      fontFamily: FontFamily.interRegular,
      fontSize: FontSize.sizeXS,
      lineHeight: LineHeight.lineHeightXS,
      fontWeight: "200",
    },
    footerView: {
      bottom: 0,
      position: "absolute",
      width: "100%",
      alignSelf: "center",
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
    navigationText: {
      fontFamily: FontFamily.interRegular,
      fontSize: FontSize.sizeSmall,
      color: Colors.primary600,
      fontWeight: "300",
      lineHeight: LineHeight.lineHeightSmall,
      textDecorationLine: "underline",
      alignSelf: "center",
    },
    iconView: {
      alignSelf: "center",
    },
    navigationWrapper: {
      flexDirection: "row",
      marginBottom: 20,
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
    dropdown: {
      height: 50,
      borderRadius: 8,
      borderBottomWidth: 1,
      borderColor: Colors.primary400,
      color: Colors.primary300,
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
    },
    dropDownContainer: {
      backgroundColor: Colors.primary900,
      borderRadius: 8,
      borderColor: Colors.primary400,
      borderWidth: 0.5,
      maxHeight: 250,
    },
    dropDownText: {
      fontFamily: FontFamily.interRegular,
      fontSize: FontSize.sizeSmall,
      color: Colors.primary500,
      fontWeight: "300",
      lineHeight: LineHeight.lineHeightSmall,
    },
  });
