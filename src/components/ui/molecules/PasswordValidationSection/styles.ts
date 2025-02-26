import {
  Colors,
  FontFamily,
  FontSize,
  LineHeight,
} from "../../../../../globalStyles";
import { StyleSheet, TextStyle, ViewStyle } from "react-native";

interface Styles {
  container: ViewStyle;
  rowView: ViewStyle;
  innerRightRowView: ViewStyle;
  innerRowView: ViewStyle;
  textView: TextStyle;
}

export default (): Styles =>
  StyleSheet.create({
    container: {
      flex: 1,
      paddingTop: 10,
    },
    rowView: {
      paddingTop: 10,
      flexDirection: "row",
    },
    innerRowView: {
      flexDirection: "row",
      alignItems: "center",
    },
    innerRightRowView: {
      flexDirection: "row",
      alignItems: "center",
      paddingLeft: 30,
    },
    textView: {
      fontFamily: FontFamily.interRegular,
      fontSize: FontSize.sizeSmall,
      color: Colors.primary600,
      fontWeight: "300",
      lineHeight: LineHeight.lineHeightXS,
      paddingLeft: 5,
    },
  });
