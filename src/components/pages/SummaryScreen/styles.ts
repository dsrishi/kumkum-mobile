import {
  Colors,
  FontFamily,
  FontSize,
  LineHeight,
} from "../../../../globalStyles";
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from "react-native";

interface Styles {
  container: ViewStyle;
  skipText: TextStyle;
  footerView: ViewStyle;
  carouselContainer: ViewStyle;
  innerContainer: ViewStyle;
}

export default (): Styles =>
  StyleSheet.create({
    container: {
      backgroundColor: Colors.primary900,
      flex: 1,
    },
    innerContainer: {
      flex: 1,
      marginHorizontal: 20,
    },
    carouselContainer: {
      flex: 1,
      justifyContent: "center",
    },
    footerView: {
      bottom: 50,
      position: "absolute",
      width: "100%",
      alignSelf: "center",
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
