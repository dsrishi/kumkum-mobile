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
  skipText: TextStyle;
  horoscopeDetailsContainer: ViewStyle;
  subHeading: TextStyle;
  detailRowContainer: ViewStyle;
  detailRow: ViewStyle;
  rowValue: TextStyle;
  rowTitle: TextStyle;
  totalMatchPercentage: TextStyle;
  whiteDivider: ViewStyle;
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
      bottom: 50,
      width: "100%",
      paddingHorizontal: 20,
    },
    headingWrapper: {
      flex: 1,
      marginHorizontal: 5,
    },
    heading: {
      fontFamily: FontFamily.interRegular,
      fontWeight: "700",
      fontSize: FontSize.sizeLarge,
      lineHeight: LineHeight.lineHeightMediumLarge,
      color: Colors.primary300,
      textAlign: "center",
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
    horoscopeDetailsContainer: {
      flex: 8,
      backgroundColor: Colors.primary200,
      borderWidth: 1,
      borderColor: Colors.primary100,
      borderRadius: 12,
      paddingHorizontal: 20,
    },
    subHeading: {
      fontFamily: FontFamily.interRegular,
      fontSize: FontSize.sizeMedium,
      color: Colors.primary300,
      fontWeight: "500",
      lineHeight: LineHeight.lineHeightSmall,
      textAlign: "left",
    },
    detailRowContainer: {
      flexDirection: "row",
      justifyContent: "space-between",
      paddingTop: 5,
      flex: 1,
    },
    detailRow: {
      flexDirection: "row",
      flex: 1,
      paddingRight: 4,
    },
    rowTitle: {
      fontFamily: FontFamily.interRegular,
      fontSize: FontSize.sizeXXS,
      color: Colors.primary300,
      fontWeight: "600",
      lineHeight: LineHeight.lineHeightXXXS,
      paddingRight: 10,
      textAlign: "left",
      flex: 1,
    },
    rowValue: {
      fontFamily: FontFamily.interRegular,
      fontSize: FontSize.sizeXXS,
      color: Colors.primary300,
      fontWeight: "200",
      lineHeight: LineHeight.lineHeightXXXS,
      textAlign: "left",
      flex: 1,
    },
    totalMatchPercentage: {
      fontFamily: FontFamily.interRegular,
      fontSize: FontSize.sizeSmall,
      color: Colors.primary300,
      fontWeight: "400",
      lineHeight: LineHeight.lineHeightMediumLarge,
      textAlign: "left",
      flex: 1,
    },
    whiteDivider: {
      paddingTop: 10,
      borderBottomWidth: 1,
      borderBottomColor: Colors.primary400,
    },
  });
