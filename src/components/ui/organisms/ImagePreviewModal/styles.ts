import {
  Colors,
  FontFamily,
  FontSize,
  LineHeight,
} from "../../../../../globalStyles";
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from "react-native";

interface Styles {
  modalContainer: ViewStyle;
  closeIcon: ViewStyle;
  headingText: TextStyle;
  description: TextStyle;
}

export default (): Styles =>
  StyleSheet.create({
    modalContainer: {
      backgroundColor: Colors.secondary100,
      borderRadius: 10,
      marginHorizontal: 50,
      borderWidth: 0.2,
      borderColor: Colors.primary300,
      overflow: "hidden",
      width: 300,
      
    },
    closeIcon: {
      alignSelf: "flex-end",
      padding: 10,
    },
    headingText: {
      fontFamily: FontFamily.interRegular,
      fontSize: FontSize.sizeSmall,
      color: Colors.primary300,
      fontWeight: "400",
      lineHeight: LineHeight.lineHeightSmall,
      alignSelf: "center",
      paddingTop: 40,
    },
    description: {
      fontFamily: FontFamily.interRegular,
      fontSize: FontSize.sizeXS,
      color: Colors.primary300,
      fontWeight: "200",
      lineHeight: LineHeight.lineHeightSmall,
      textAlign: "center",
      paddingVertical: 10,
      paddingHorizontal: 30,
    },
  });
