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
  navigationWrapper: ViewStyle;
  navigationText: TextStyle;
  iconView: ViewStyle;
  carouselContainer: ViewStyle;
  imageContentContainer: ViewStyle;
  contentTitleText: TextStyle;
  subContentText: TextStyle;
  percentageWrapper: ViewStyle;
  percentageText: TextStyle;
  descriptionWrapper: ViewStyle;
  descriptionText: TextStyle;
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
      // flexGrow: 1,
      // position: "absolute",
      // top: 45,
      width: "100%",
      // bottom: 50,
    },
    navigationWrapper: {
      flexDirection: "row",
      // flex: 1,
      // paddingHorizontal: 20,
      paddingBottom: 10,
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
    },
    carouselContainer: {
      flex: 1,
    },
    imageContentContainer: {
      flex: 2,
      flexDirection: "row",
      bottom: 12,
      justifyContent: "space-between",
      width: "100%",
      paddingHorizontal: 20,
    },
    contentTitleText: {
      color: Colors.primary100,
      fontFamily: FontFamily.interRegular,
      fontSize: FontSize.sizeMediumLarge,
      textAlign: "center",
      fontWeight: "700",
    },
    subContentText: {
      color: Colors.primary100,
      fontFamily: FontFamily.interRegular,
      fontSize: FontSize.sizeXXS,
      textAlign: "center",
      lineHeight: LineHeight.lineHeightSmall,
      fontWeight: "200",
      paddingLeft: 5,
    },
    percentageWrapper: {
      backgroundColor: Colors.primary000,
      borderRadius: 999,
      alignSelf: "center",
      justifyContent: "center",
    },
    percentageText: {
      color: Colors.primary100,
      fontFamily: FontFamily.interRegular,
      fontSize: FontSize.sizeXS,
      textAlign: "center",
      lineHeight: LineHeight.lineHeightSmall,
      fontWeight: "600",
      paddingHorizontal: 10,
      paddingVertical: 14,
    },
    descriptionWrapper: {
      flexDirection: "row",
      paddingTop: 10,
      alignSelf: "flex-start",
      flex: 1,
      paddingHorizontal: 20,
    },
    descriptionText: {
      color: Colors.primary100,
      fontFamily: FontFamily.interRegular,
      fontSize: FontSize.sizeXS,
      fontWeight: "300",
      lineHeight: LineHeight.lineHeightXS,
      paddingLeft: 10,
      paddingRight: 20,
    },
  });
