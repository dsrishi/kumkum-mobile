import {
  Colors,
  FontFamily,
  FontSize,
  LineHeight,
} from "../../../../../globalStyles";
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from "react-native";

interface Styles {
  heading: TextStyle;
  headingWrapper: ViewStyle;
  subheading: TextStyle;
  whiteDivider: ViewStyle;
}

export default (): Styles =>
  StyleSheet.create({
    headingWrapper: {
      flex: 2,
      marginHorizontal: 5,
    },
    heading: {
      fontFamily: FontFamily.interRegular,
      fontWeight: "700",
      fontSize: FontSize.sizeLarge,
      lineHeight: LineHeight.lineHeightMediumLarge,
      color: Colors.primary300,
    },
    subheading: {
      fontFamily: FontFamily.interRegular,
      fontWeight: "600",
      fontSize: FontSize.sizeSmall,
      lineHeight: LineHeight.lineHeightXXXS,
      color: Colors.primary300,
      paddingTop: 20,
    },
    whiteDivider: {
      paddingTop: 20,
      borderBottomWidth: 1,
      borderBottomColor: Colors.primary400,
    },
  });
