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
  dateTimeView: ViewStyle;
  dateText: TextStyle;
  timeText: TextStyle;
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
      position: "absolute",
      top: Platform.OS === "ios" ? 80 : 50,
      width: "100%",
      bottom: 50,
      paddingHorizontal: 20,
    },
    dateTimeView: {
      flexDirection: "row",
      marginTop: 20,
      alignSelf: "center",
    },
    dateText: {
      fontFamily: FontFamily.interRegular,
      fontSize: FontSize.sizeXXS,
      color: Colors.primary300,
      fontWeight: "400",
      lineHeight: LineHeight.lineHeightXXXS,
      textAlign: "center",
    },
    timeText: {
      fontFamily: FontFamily.interRegular,
      fontSize: FontSize.sizeXXS,
      color: Colors.primary300,
      fontWeight: "200",
      lineHeight: LineHeight.lineHeightXXXS,
      textAlign: "center",
      paddingLeft: 5,
    },
  });
