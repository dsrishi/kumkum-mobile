import {
  Colors,
  FontFamily,
  FontSize,
  LineHeight,
} from "../../../../../globalStyles";
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from "react-native";

interface Styles {
  optionsWrapper: ViewStyle;
  optionItemWrapper: ViewStyle;
  middleOptionItemWrapper: ViewStyle;
  optionText: TextStyle;
}

export default (): Styles =>
  StyleSheet.create({
    optionsWrapper: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      paddingTop: 20,
    },
    optionItemWrapper: {
      flexDirection: "column",
      alignItems: "center",
      paddingHorizontal: 25,
    },
    middleOptionItemWrapper: {
      flexDirection: "column",
      alignItems: "center",
      borderLeftWidth: 1,
      borderRightWidth: 1,
      borderColor: Colors.primary400,
      paddingHorizontal: 25,
    },
    optionText: {
      color: Colors.primary300,
      fontFamily: FontFamily.interRegular,
      fontSize: FontSize.sizeXXS,
      textAlign: "center",
      fontWeight: "100",
      lineHeight: LineHeight.lineHeightSmall,
    },
  });
