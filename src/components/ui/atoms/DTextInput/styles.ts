import { StyleSheet, TextStyle, ViewStyle } from "react-native";

import { Colors } from "../../../../../globalStyles";

interface Styles {
  textInputView: TextStyle;
  inputWrapper: ViewStyle;
  inputIcon: ViewStyle;
}

export default (): Styles =>
  StyleSheet.create({
    inputWrapper: {
      flexDirection: "row",
      flex: 1,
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
  });
