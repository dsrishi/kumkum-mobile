import { Colors, FontFamily, FontSize } from "../../../../../globalStyles";
import { StyleSheet, TextStyle, ViewStyle } from "react-native";

interface Styles {
  primaryButton: ViewStyle;
  primaryButtonText: TextStyle;
}

export default (): Styles =>
  StyleSheet.create({
    primaryButton: {
      backgroundColor: Colors.primary000,
      width: "100%",
      paddingVertical: 15,
      paddingHorizontal: 24,
      borderRadius: 20,
    },
    primaryButtonText: {
      fontFamily: FontFamily.interRegular,
      fontSize: FontSize.sizeMedium,
      color: Colors.primary100,
      textAlign: "center",
      fontWeight: "700",
      lineHeight: 20,
    },
  });
