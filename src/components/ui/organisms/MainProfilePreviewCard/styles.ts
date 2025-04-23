import {
  Colors,
  FontFamily,
  FontSize,
  LineHeight,
} from "../../../../../globalStyles";
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from "react-native";

interface Styles {
  modalContainer: ViewStyle;
  modalWrapper: ViewStyle;
  imageContainer: ImageStyle;
  imageContentContainer: ViewStyle;
  contentTitleText: TextStyle;
  subContentText: TextStyle;
  percentageWrapper: ViewStyle;
  percentageText: TextStyle;
  descriptionWrapper: ViewStyle;
  descriptionText: TextStyle;
  detailRowWrapper: ViewStyle;
  detailRowInnerWrapperLeft: ViewStyle;
  detailRowInnerWrapperRight: ViewStyle;
  detailsText: TextStyle;
  textButton: ViewStyle;
  likeActionWrapper: ViewStyle;
  likeActionText: TextStyle;
  likeActionEmoji: TextStyle;
  dislikeActionWrapper: ViewStyle;
  actionWrapper: ViewStyle;
  actionContainer: ViewStyle;
  emojiText: TextStyle;
  actionText: TextStyle;
}

export default (width: number, height: number): Styles =>
  StyleSheet.create({
    modalContainer: {
      backgroundColor: Colors.secondary100,
      borderRadius: 10,
      borderWidth: 0.2,
      borderColor: Colors.primary300,
      // padding: 20,
      // marginTop: 20,
      // marginBottom: 20,
      minHeight: height - 400, //330
      padding: "1%",
    },
    modalWrapper: {
      alignSelf: "center",
      justifyContent: "center",
      padding: "2%",
    },
    imageContainer: {
      height: height * (height > 800 ? 350 / 1000 : 350 / 1000), //560
      width: "100%",
      borderTopLeftRadius: 16,
      borderTopRightRadius: 16,
    },
    imageContentContainer: {
      flexDirection: "row",
      position: "absolute",
      bottom: 10,
      justifyContent: "space-between",
      width: "100%",
      zIndex: 10,
      elevation: 10,
      paddingHorizontal: 20,
    },
    contentTitleText: {
      color: Colors.primary100,
      fontFamily: FontFamily.interRegular,
      fontSize: FontSize.sizeMediumLarge,
      textAlign: "left",
      fontWeight: "700",
    },
    subContentText: {
      color: Colors.primary100,
      fontFamily: FontFamily.interRegular,
      fontSize: FontSize.sizeXS,
      textAlign: "center",
      //    lineHeight: LineHeight.lineHeightSmall,
      fontWeight: "300",
    },
    percentageWrapper: {
      backgroundColor: Colors.primary000,
      borderRadius: 12,
      alignSelf: "center",
      justifyContent: "center",
    },
    percentageText: {
      color: Colors.primary100,
      fontFamily: FontFamily.interRegular,
      fontSize: FontSize.sizeXS,
      textAlign: "center",
      lineHeight: LineHeight.lineHeightSmall,
      fontWeight: "bold",
      paddingHorizontal: 10,
      paddingVertical: 5,
    },
    descriptionWrapper: {
      flexDirection: "row",
      marginTop: 20,
      alignSelf: "flex-start",
    },
    descriptionText: {
      color: Colors.primary100,
      fontFamily: FontFamily.interRegular,
      fontSize: FontSize.sizeXXS,
      fontWeight: "300",
      lineHeight: LineHeight.lineHeightXS,
      paddingLeft: 10,
      paddingRight: 20,
    },
    detailRowWrapper: {
      flexDirection: "row",
      paddingTop: 10,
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
      fontSize: FontSize.sizeXXS,
      fontWeight: "300",
      lineHeight: LineHeight.lineHeightSmall,
      paddingLeft: 10,
      textAlign: "left",
    },
    textButton: {
      backgroundColor: Colors.primary000,
      borderRadius: 10,
      paddingVertical: 5,
      paddingRight: 10,
      marginLeft: 10,
    },
    likeActionWrapper: {
      position: "absolute",
      top: 20,
      left: -45,
      backgroundColor: "#0DA000",
      paddingVertical: 10,
      paddingHorizontal: 15,
      zIndex: 1,
      borderRadius: 10,
    },
    likeActionText: {
      color: Colors.primary300,
      fontFamily: FontFamily.interRegular,
      fontSize: FontSize.sizeMediumLarge,
      textAlign: "center",
      fontWeight: "600",
      lineHeight: LineHeight.lineHeightSmall,
      paddingTop: 10,
    },
    likeActionEmoji: {
      fontSize: 36,
      textAlign: "center",
    },
    dislikeActionWrapper: {
      position: "absolute",
      top: 80,
      right: -45,
      backgroundColor: Colors.primary000,
      paddingVertical: 10,
      paddingHorizontal: 8,
      zIndex: 1,
      borderRadius: 10,
      alignSelf: "center",
      justifyContent: "center",
    },
    actionWrapper: {
      flexDirection: "row",
      alignSelf: "center",
      justifyContent: "center",
    },
    actionContainer: {
      flexDirection: "column",
      alignSelf: "center",
      justifyContent: "center",
    },
    emojiText: {
      fontSize: 36,
      textAlign: "center",
    },
    actionText: {
      color: Colors.primary100,
      fontFamily: FontFamily.interRegular,
      fontSize: FontSize.sizeXXS,
      textAlign: "center",
      fontWeight: "600",
      lineHeight: LineHeight.lineHeightSmall,
    },
  });
