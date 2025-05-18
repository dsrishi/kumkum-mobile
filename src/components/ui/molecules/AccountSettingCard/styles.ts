import {
  Colors,
  FontFamily,
  FontSize,
  LineHeight,
} from "../../../../../globalStyles";
import {
  ImageStyle,
  Platform,
  StyleSheet,
  TextStyle,
  ViewStyle,
} from "react-native";

interface Styles {
  cardContainer: ViewStyle;
  matchCardInner: ViewStyle;
  cardImage: ImageStyle;
  cardNameText: TextStyle;
  cardYrsText: TextStyle;
  cardPercentageText: TextStyle;
  cardTextWrapper: ViewStyle;
  matchPercentageText: TextStyle;
  percentageTextWrapper: ViewStyle;
  detailRowWrapper: ViewStyle;
  detailsText: TextStyle;
}

export default (): Styles =>
  StyleSheet.create({
    cardContainer: {
      backgroundColor: Colors.primary400,
      borderWidth: 1,
      borderRadius: 10,
      padding: 10,
      marginVertical: 20,
      marginHorizontal: 20,
      borderColor: Colors.primary300,
    },
    matchCardInner: {
      width: "100%",
      height: 270,
      borderColor: Colors.secondary000,
      borderRadius: 16,
      borderWidth: 3,
      alignSelf: "center",
    },
    cardImage: {
      width: "100%",
      height: 263,
      borderRadius: 16,
      overflow: "hidden",
    },
    cardNameText: {
      fontFamily: FontFamily.interRegular,
      fontSize: FontSize.sizeMedium,
      color: Colors.primary300,
      fontWeight: "700",
      lineHeight: LineHeight.lineHeightSmall,
      paddingRight: 5,
    },
    cardYrsText: {
      fontFamily: FontFamily.interRegular,
      fontSize: FontSize.sizeSmall,
      color: Colors.primary300,
      fontWeight: "300",
      lineHeight: LineHeight.lineHeightXXS,
      paddingVertical: 5,
    },
    cardPercentageText: {
      fontFamily: FontFamily.interRegular,
      fontSize: FontSize.sizeXS,
      color: Colors.primary500,
      fontWeight: "400",
      lineHeight: LineHeight.lineHeightXXS,
      paddingVertical: 1,
    },
    cardTextWrapper: {
      position: "absolute",
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      width: "100%",
      alignSelf: "center",
      bottom: 0,
      height: 70,
    },
    percentageTextWrapper: {
      position: "absolute",
      top: 12,
      left: 10,
    },
    matchPercentageText: {
      fontFamily: FontFamily.interRegular,
      fontSize: FontSize.sizeSmall,
      color: Colors.primary300,
      fontWeight: "600",
      lineHeight: LineHeight.lineHeightSmall,
    },
    detailRowWrapper: {
      flex: 1,
      flexDirection: "row",
      paddingTop: 10,
      alignSelf: "flex-start",
    },
    detailsText: {
      color: Colors.primary100,
      fontFamily: FontFamily.interRegular,
      fontSize: FontSize.sizeXS,
      fontWeight: "300",
      lineHeight: LineHeight.lineHeightSmall,
      paddingLeft: 10,
      paddingRight: 40,
      textAlign: "left",
    },
  });
