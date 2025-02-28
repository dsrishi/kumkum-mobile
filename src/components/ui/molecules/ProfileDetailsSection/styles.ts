import {
  Colors,
  FontFamily,
  FontSize,
  LineHeight,
} from "../../../../../globalStyles";
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from "react-native";

interface Styles {
  container: ViewStyle;
  detailRowWrapper: ViewStyle;
  detailsText: TextStyle;
  detailRowInnerWrapperLeft: ViewStyle;
  detailRowInnerWrapperRight: ViewStyle;
  seeMoreText: TextStyle;
  seeMoreWrapper: ViewStyle;
  textButton: ViewStyle;
}

export default (): Styles =>
  StyleSheet.create({
    container: {
      width: "100%",
      paddingHorizontal: 20,
      flex: 1,
    },
    detailRowWrapper: {
      flexDirection: "row",
      paddingTop: 10,
      gap: 20,
      alignSelf: "flex-start",
    },
    detailRowInnerWrapperLeft: {
      flex: 0.5,
      flexDirection: "row",
      justifyContent: "flex-start",
    },
    detailRowInnerWrapperRight: {
      flex: 0.5,
      flexDirection: "row",
      justifyContent: "flex-start",
    },
    detailsText: {
      color: Colors.primary100,
      fontFamily: FontFamily.interRegular,
      fontSize: FontSize.sizeXS,
      fontWeight: "300",
      lineHeight: LineHeight.lineHeightSmall,
      paddingLeft: 10,
      textAlign: "left",
    },
    seeMoreWrapper: {
      flexDirection: "row",
      paddingVertical: 5,
      alignSelf: "center",
    },
    seeMoreText: {
      fontFamily: FontFamily.interRegular,
      fontSize: FontSize.sizeSmall,
      color: Colors.primary1000,
      fontWeight: "600",
      lineHeight: LineHeight.lineHeightSmall,
      paddingTop: 10,
      textAlign: "center",
    },
    textButton: {
      backgroundColor: Colors.primary400,
      borderRadius: 10,
      paddingVertical: 5,
      paddingRight: 10,
      marginLeft: 10,
    },
  });
