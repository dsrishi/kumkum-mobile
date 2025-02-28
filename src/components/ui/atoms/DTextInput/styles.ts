import {
  Colors,
  FontFamily,
  FontSize,
  LineHeight,
} from "../../../../../globalStyles";
import { StyleSheet, TextStyle, ViewStyle } from "react-native";

interface Styles {
  textInputView: TextStyle;
  inputWrapper: ViewStyle;
  inputIcon: ViewStyle;
  warningText: TextStyle;
}

export default (): Styles =>
  StyleSheet.create({
    inputWrapper: {
      flexDirection: "row",
    },
    textInputView: {
      borderBottomWidth: 1,
      borderColor: Colors.primary400,
      paddingVertical: 15,
      paddingLeft: 20,
      color: Colors.primary300,
      flex: 8,
      fontWeight: "400",
    },
    inputIcon: {
      position: "absolute",
      flex: 1,
      alignSelf: "center",
      right: 20,
    },
    warningText: {
      color: Colors.secondary300,
      fontSize: FontSize.sizeXS,
      fontFamily: FontFamily.interRegular,
      marginTop: 5,
      fontWeight: "400",
      lineHeight: LineHeight.lineHeightSmall,
    },
  });
