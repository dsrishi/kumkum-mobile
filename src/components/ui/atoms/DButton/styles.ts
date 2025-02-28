import {
  Colors,
  FontFamily,
  FontSize,
  LineHeight,
} from "../../../../../globalStyles";
import { StyleSheet, TextStyle, ViewStyle } from "react-native";

interface Styles {
  primaryButton: ViewStyle;
  primaryButtonText: TextStyle;
  primaryButtonSmall: TextStyle;
  primaryButtonTextSmall: TextStyle;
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
      lineHeight: LineHeight.lineHeightSmall,
    },
    primaryButtonSmall: {
      backgroundColor: Colors.primary000,
      width: "100%",
      paddingVertical: 10,
      paddingHorizontal: 12,
      borderRadius: 20,
    },
    primaryButtonTextSmall: {
      fontFamily: FontFamily.interRegular,
      fontSize: FontSize.sizeSmall,
      color: Colors.primary100,
      textAlign: "center",
      fontWeight: "700",
      lineHeight: LineHeight.lineHeightSmall,
    },
  });
