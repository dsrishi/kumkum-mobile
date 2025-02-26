import {
  Colors,
  FontFamily,
  FontSize,
  LineHeight,
} from "../../../../../globalStyles";
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from "react-native";

interface Styles {
  progressBarWrapper: ViewStyle;
  progressItemWrapper: ViewStyle;
  progressBarView: ViewStyle;
  ProgressTitle: TextStyle;
  contentIconView: ViewStyle;
}

export default (): Styles =>
  StyleSheet.create({
    progressBarWrapper: {
      flexDirection: "row",
      // flex: 1,
      // top: 0,
      // position: "absolute",
      alignSelf: "center",
    },
    progressItemWrapper: {
      alignSelf: "center",
      justifyContent: "center",
      paddingHorizontal: 10,
      flex: 1,
    },
    progressBarView: {
      backgroundColor: Colors.primary200,
      borderRadius: 10,
    },
    ProgressTitle: {
      color: Colors.primary300,
      fontSize: FontSize.sizeXXS,
      fontFamily: FontFamily.interRegular,
      textAlign: "center",
      marginTop: 5,
      fontWeight: "200",
    },
    contentIconView: {
      alignSelf: "center",
      justifyContent: "center",
      paddingRight: 5,
    },
  });
