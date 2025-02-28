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
  heading: TextStyle;
  headingWrapper: ViewStyle;
  navigationText: TextStyle;
  iconView: ViewStyle;
  navigationWrapper: ViewStyle;
  primaryIconWrapper: ViewStyle;
  logOutText: TextStyle;
  subHeading: TextStyle;
  accountItemWrapper: ViewStyle;
  accountItemTitleWrapper: ViewStyle;
  accountItemIconWrapper: ViewStyle;
  whiteBorder: ViewStyle;
  itemDescription: TextStyle;
  toggleView: ViewStyle;
  readSubHeading: TextStyle;
}

export default (): Styles =>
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
      // top: Platform.OS === "ios" ? 50 : 50,
      width: "100%",
      paddingHorizontal: 20,
    },
    headingWrapper: {
      // flex: 1,
      marginHorizontal: 5,
      // marginTop: 30,
    },
    heading: {
      fontFamily: FontFamily.interRegular,
      fontWeight: "700",
      fontSize: FontSize.sizeLarge,
      lineHeight: LineHeight.lineHeightMediumLarge,
      color: Colors.primary300,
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
      paddingBottom: 10,
    },
    readSubHeading: {
      fontFamily: FontFamily.interRegular,
      fontWeight: "600",
      fontSize: FontSize.sizeSmall,
      color: "gray",
      lineHeight: LineHeight.lineHeightSmall,
      marginTop: 20,
    },
    subHeading: {
      fontFamily: FontFamily.interRegular,
      fontWeight: "600",
      fontSize: FontSize.sizeSmall,
      color: Colors.primary300,
      lineHeight: LineHeight.lineHeightSmall,
      marginTop: 20,
    },
    accountItemWrapper: {
      flexDirection: "row",
      marginTop: 20,
    },
    accountItemTitleWrapper: {
      alignSelf: "center",
      flex: 0.8,
    },
    accountItemIconWrapper: {
      flex: 0.2,
    },
    logOutText: {
      fontFamily: FontFamily.interRegular,
      fontSize: FontSize.sizeXS,
      color: Colors.primary500,
      fontWeight: "600",
      lineHeight: LineHeight.lineHeightXS,
      opacity: 0.75,
    },
    primaryIconWrapper: {
      borderRadius: 12,
      backgroundColor: Colors.primary400,
      alignSelf: "center",
      justifyContent: "center",
      width: 44,
      height: 44,
    },
    whiteBorder: {
      marginTop: 20,
      borderBottomWidth: 0.6,
      borderColor: Colors.primary400,
    },
    itemDescription: {
      color: Colors.primary600,
      fontFamily: FontFamily.interRegular,
      fontSize: FontSize.sizeXS,
      fontWeight: "200",
      lineHeight: LineHeight.lineHeightXXS,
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
  });
