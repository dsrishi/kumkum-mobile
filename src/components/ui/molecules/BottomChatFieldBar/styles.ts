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
  redLine: ViewStyle;
  bottomBarContainer: ViewStyle;
  textInputContainer: ViewStyle;
  textInputWrapper: ViewStyle;
  iconWrapper: ViewStyle;
  iconInnerWrapper: ViewStyle;
  iconView: ViewStyle;
}

export default (message: string): Styles =>
  StyleSheet.create({
    redLine: {
      borderWidth: 1,
      borderColor: "red",
    },
    bottomBarContainer: {
      flexDirection: "row",
      paddingTop: 15,
    },
    textInputContainer: {
      flex: message ? 0.8 : 1,
    },
    textInputWrapper: {
      borderWidth: 1,
      borderColor: Colors.primary600,
      borderRadius: 12,
      flexDirection: "row",
      alignItems: "center",
      height: 50,
    },
    iconWrapper: {
      flex: 0.2,
      alignSelf: "center",
    },
    iconInnerWrapper: {
      backgroundColor: "red",
      borderRadius: 12,
      alignSelf: "center",
    },
    iconView: {
      padding: 10,
      alignSelf: "center",
    },
  });
