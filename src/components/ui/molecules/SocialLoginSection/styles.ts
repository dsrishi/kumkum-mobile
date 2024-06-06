import { Colors, FontFamily, FontSize } from "../../../../../globalStyles";
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from "react-native";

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
      paddingHorizontal: 24,
      paddingVertical: 10,
      alignSelf: "center",
      justifyContent: "center",
      flexDirection: "row",
      width: "100%",
      marginBottom: 14,
    },
    iconWrapper: {
      height: 23,
      width: 23,
    },
    iconText: {
      fontFamily: FontFamily.interRegular,
      fontWeight: "400",
      fontSize: FontSize.sizeSmall,
      lineHeight: 17.64,
      color: Colors.primary500,
      paddingLeft: 10,
      alignSelf: "center",
    },
  });
