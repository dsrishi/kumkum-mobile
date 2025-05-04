import {
  Colors,
  FontFamily,
  FontSize,
  LineHeight,
} from "../../../../../globalStyles";
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from "react-native";

interface Styles {
  container: ViewStyle;
  contentContainer: ViewStyle;
  titleText: TextStyle;
  descriptionText: TextStyle;
  optionContainer: ViewStyle;
  optionText: TextStyle;
  primaryIconWrapper: ViewStyle;
  successIconBasic: ViewStyle;
  addIconWrapper: ViewStyle;
}

export default (): Styles =>
  StyleSheet.create({
    container: {
      paddingVertical: 10,
      flex: 1,
    },
    contentContainer: {
      flex: 1,
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
    },
    titleText: {
      fontFamily: FontFamily.interRegular,
      fontWeight: "600",
      fontSize: FontSize.sizeSmall,
      lineHeight: LineHeight.lineHeightSmall,
      color: Colors.primary300,
    },
    descriptionText: {
      fontFamily: FontFamily.interRegular,
      fontWeight: "400",
      fontSize: FontSize.sizeXS,
      lineHeight: LineHeight.lineHeightXS,
      color: Colors.primary600,
    },
    optionContainer: {
      backgroundColor: Colors.primary400,
      borderRadius: 50,
      borderWidth: 0.5,
      borderColor: Colors.primary600,
      marginTop: 5,
    },
    optionText: {
      fontFamily: FontFamily.interRegular,
      fontSize: FontSize.sizeXS,
      color: Colors.primary300,
      fontWeight: "400",
      lineHeight: LineHeight.lineHeightSmall,
      paddingVertical: 10,
      textAlign: "center",
    },
    primaryIconWrapper: {
      borderRadius: 12,
      alignSelf: "center",
      justifyContent: "center",
      backgroundColor: Colors.primary400,
      marginRight: 5,
    },
    successIconBasic: {
      alignSelf: "center",
      justifyContent: "center",
      marginRight: 10,
    },
    addIconWrapper: {
      borderRadius: 12,
      alignSelf: "center",
      justifyContent: "center",
      backgroundColor: Colors.primary000,
      marginRight: 5,
    },
  });
