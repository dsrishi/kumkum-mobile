import {
  Colors,
  FontFamily,
  FontSize,
  LineHeight,
} from "../../../../../globalStyles";
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from "react-native";
import { responsiveLineHeight } from "../../../../utils/tabSizing";

interface Styles {
  buttonOuterView: ViewStyle;
  iconWrapper: ImageStyle;
  iconText: TextStyle;
}

export default (): Styles =>
  StyleSheet.create({
    buttonOuterView: {
      backgroundColor: Colors.primary400,
      borderRadius: 50,
      paddingHorizontal: 13,
      paddingVertical: 13,
      alignSelf: "center",
      justifyContent: "center",
      flexDirection: "row",
      width: "100%",
      marginBottom: 14,
      gap: 10,
    },
    iconWrapper: {
      height: 16,
      width: 16,
    },
    iconText: {
      fontFamily: FontFamily.interRegular,
      fontWeight: "400",
      fontSize: FontSize.sizeMedium,
      lineHeight: responsiveLineHeight(17.64),
      color: Colors.primary500,
      alignSelf: "center",
    },
  });
