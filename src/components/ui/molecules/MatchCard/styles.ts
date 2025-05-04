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
  cardTextWrapper: ViewStyle;
  matchPercentageText: TextStyle;
  percentageTextWrapper: ViewStyle;
  detailRowWrapper: ViewStyle;
  detailsText: TextStyle;
}

export default (width: number, height: number): Styles =>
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
      height: "100%",
      borderRadius: 16,
      overflow: "hidden",
    },
    cardNameText: {
      fontFamily: FontFamily.interRegular,
      fontSize: FontSize.sizeMediumLarge,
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
      padding: 5,
    },
    cardTextWrapper: {
      position: "absolute",
      flexDirection: "row",
      alignSelf: "center",
      bottom: 0,
      paddingLeft: 10,
      height: 70,
      width: "100%",
      justifyContent: "space-between",
      alignItems: "center",
    },
    percentageTextWrapper: {
      position: "absolute",
      top: 14,
      left: 16,
    },
    matchPercentageText: {
      fontFamily: FontFamily.interRegular,
      fontSize: FontSize.sizeXXS,
      color: Colors.primary300,
      fontWeight: "bold",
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
