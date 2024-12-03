import { StyleSheet, ViewStyle } from "react-native";

interface Styles {
  imageRow: ViewStyle;
}

export default (): Styles =>
  StyleSheet.create({
    imageRow: {
      flexDirection: "row",
    },
  });
