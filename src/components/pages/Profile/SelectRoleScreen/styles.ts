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
  radioButtonWrapper: ViewStyle;
  radioButtonItemWrapper: ViewStyle;
  radioButtonText: TextStyle;
  footerView: ViewStyle;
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
      // bottom: 50,
      paddingHorizontal: 20,
    },
    headingWrapper: {
      // flex: 1,
      // marginTop: "20%",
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
      fontWeight: "500",
      lineHeight: LineHeight.lineHeightSmall,
      paddingTop: 20,
    },
    radioButtonWrapper: {
      // flex: 4,
      flexDirection: "column",
      paddingTop: 20,
      paddingLeft: "10%",
    },
    radioButtonItemWrapper: {
      flexDirection: "row",
      marginBottom: 20,
    },
    radioButtonText: {
      color: Colors.primary300,
      fontSize: FontSize.sizeSmall,
      fontFamily: FontFamily.interRegular,
      fontWeight: "400",
      paddingLeft: 10,
      alignSelf: "center",
    },
    footerView: {
      bottom: 0,
      // position: "absolute",
      width: "100%",
      alignSelf: "center",
    },
  });
