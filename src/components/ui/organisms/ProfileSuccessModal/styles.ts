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
  skipText: TextStyle;
  mainHeadingText: TextStyle;
}

export default (): Styles =>
  StyleSheet.create({
    modalContainer: {
      backgroundColor: Colors.secondary100,
      borderRadius: 10,
      marginHorizontal: 50,
      borderWidth: 0.2,
      borderColor: Colors.primary300,
    },
    closeIcon: {
      alignSelf: "flex-end",
      padding: 10,
    },
    mainHeadingText: {
      fontFamily: FontFamily.interRegular,
      fontSize: FontSize.sizeMediumLarge,
      color: Colors.primary300,
      fontWeight: "100",
      lineHeight: LineHeight.lineHeightSmall,
      alignSelf: "center",
      textAlign: "center",
      paddingHorizontal: 20,
      paddingTop: 20,
    },
    headingText: {
      fontFamily: FontFamily.interRegular,
      fontSize: FontSize.sizeSmall,
      color: Colors.primary300,
      fontWeight: "400",
      lineHeight: LineHeight.lineHeightSmall,
      alignSelf: "center",
      paddingTop: 20,
      textAlign: "center",
      paddingHorizontal: 20,
    },
    description: {
      fontFamily: FontFamily.interRegular,
      fontSize: FontSize.sizeXS,
      color: Colors.primary300,
      fontWeight: "200",
      lineHeight: LineHeight.lineHeightSmall,
      textAlign: "center",
      paddingVertical: 10,
      paddingHorizontal: 20,
    },
    skipText: {
      fontFamily: FontFamily.interRegular,
      fontSize: FontSize.sizeSmall,
      color: Colors.primary1000,
      fontWeight: "600",
      lineHeight: LineHeight.lineHeightSmall,
      paddingTop: 10,
      alignSelf: "center",
    },
  });
