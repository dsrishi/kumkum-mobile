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
  subHeading: TextStyle;
  headingWrapper: ViewStyle;
  footerView: ViewStyle;
  skipText: TextStyle;
  navigationText: TextStyle;
  iconView: ViewStyle;
  navigationWrapper: ViewStyle;
  bamText: TextStyle;
  matchContentsWrapper: ViewStyle;
  matchCard: ViewStyle;
  matchCardInner: ViewStyle;
  cardImage: ImageStyle;
  cardNameText: TextStyle;
  cardYrsText: TextStyle;
  matchCard2: ViewStyle;
  matchCardInner2: ViewStyle;
  matchPercentageText: TextStyle;
  cardTextWrapper: ViewStyle;
  heartIconWrapper: ViewStyle;
  percentageTextWrapper: ViewStyle;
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
    headingWrapper: {
      flex: 1,
      alignItems: "center",
      paddingTop: 50,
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
      textAlign: "center",
      paddingHorizontal: 20,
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
      textAlign: "center",
    },
    iconView: {
      alignSelf: "center",
    },
    navigationWrapper: {
      flexDirection: "row",
      backgroundColor: Colors.primary400,
      borderRadius: 12,
      width: 70,
      paddingVertical: 10,
      paddingHorizontal: 15,
      justifyContent: "center",
      alignSelf: "flex-start",
    },
    bamText: {
      fontFamily: FontFamily.interRegular,
      fontSize: FontSize.sizeMediumLarge,
      color: Colors.primary300,
      fontWeight: "300",
      lineHeight: LineHeight.lineHeightMedium,
    },
    matchContentsWrapper: {
      flex: 5,
      top: 20,
    },
    matchCard: {
      position: "absolute",
      top: 20,
      left: 30,
      transform: [{ rotate: "-8.84deg" }],
    },
    matchCardInner: {
      width: 189,
      height: 254,
      borderColor: Colors.primary000,
      borderRadius: 16,
      borderWidth: 3,
      alignSelf: "center",
    },
    cardImage: {
      width: "100%",
      height: "100%",
      borderRadius: 16,
    },
    cardNameText: {
      fontFamily: FontFamily.interRegular,
      fontSize: FontSize.sizeMedium,
      color: Colors.primary300,
      fontWeight: "700",
      lineHeight: LineHeight.lineHeightXS,
      paddingRight: 5,
    },
    cardYrsText: {
      fontFamily: FontFamily.interRegular,
      fontSize: 8,
      color: Colors.primary300,
      fontWeight: "300",
      lineHeight: LineHeight.lineHeightXS,
    },
    matchCard2: {
      position: "absolute",
      top: 70,
      right: 30,
      transform: [{ rotate: "8.84deg" }],
    },
    matchCardInner2: {
      width: 189,
      height: 254,
      borderColor: Colors.secondary000,
      borderRadius: 16,
      borderWidth: 3,
      alignSelf: "center",
    },
    matchPercentageText: {
      fontFamily: FontFamily.interRegular,
      fontSize: FontSize.sizeMedium,
      color: Colors.primary300,
      fontWeight: "600",
      lineHeight: LineHeight.lineHeightSmall,
      transform: [{ rotate: "8.32deg" }],
    },
    cardTextWrapper: {
      position: "absolute",
      flexDirection: "row",
      alignSelf: "flex-start",
      bottom: 10,
      paddingLeft: 10,
    },
    heartIconWrapper: {
      position: "absolute",
      top: 65,
      left: -37,
    },
    percentageTextWrapper: {
      position: "absolute",
      transform: [{ rotate: "-8.66deg" }],
      top: 88,
      left: -17,
    },
  });
