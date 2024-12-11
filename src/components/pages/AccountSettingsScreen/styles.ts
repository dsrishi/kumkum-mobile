import { Colors, FontFamily, FontSize } from "../../../../globalStyles";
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
  heading: TextStyle;
  subHeading: TextStyle;
  navigationWrapper: ViewStyle;
  iconView : ViewStyle;
  navigationText: TextStyle;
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
      marginHorizontal: 5,
      marginTop: 10,
    },
    heading: {
      fontFamily: FontFamily.interRegular,
      fontWeight: "700",
      fontSize: FontSize.sizeLarge,
      lineHeight: 28,
      color: Colors.primary300,
    },
    subHeading: {
      fontFamily: FontFamily.interRegular,
      fontWeight: "400",
      fontSize: FontSize.sizeXS,
      lineHeight: 20,
      color: Colors.primary300,
      marginRight: 10,
      marginTop: 10,
    },
    navigationWrapper: {
      flexDirection: "row",
    },
    iconView: {
      alignSelf: "center",
      paddingTop: 5,
    },
    navigationText: {
      fontFamily: FontFamily.interRegular,
      fontSize: FontSize.sizeSmall,
      color: Colors.primary600,
      fontWeight: "300",
      lineHeight: 20,
      paddingTop: 5,
      textDecorationLine: "underline",
      alignSelf: "center",
    },
  });
