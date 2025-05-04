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
}

export default (width: number): Styles =>
  StyleSheet.create({
    modalContainer: {
      backgroundColor: Colors.secondary100,
      borderRadius: 10,
      marginHorizontal: 25,
      borderWidth: 0.2,
      borderColor: Colors.primary300,
      padding: 20,
    },
    modalWrapper: {
      alignItems: "center",
      justifyContent: "center",
     
    },
    imageContainer: {
      height: 310,
      width: width - 90,
      borderTopLeftRadius: 16,
      borderTopRightRadius: 16,
    },
    imageContentContainer: {
      flexDirection: "row",
      position: "absolute",
      bottom: 0,
      left: 0,
      right: 0,
      justifyContent: "space-between",
      width: width - 90,
      paddingHorizontal: 20,
      paddingVertical: 15,
      backgroundColor: 'rgba(0,0,0,0.5)',
    
    },
    contentTitleText: {
      color: Colors.primary100,
      fontFamily: FontFamily.interRegular,
      fontSize: FontSize.sizeMediumLarge,
      textAlign: "center",
      fontWeight: "700",
      lineHeight: LineHeight.lineHeightSmall,
    },
    subContentText: {
      color: Colors.primary100,
      fontFamily: FontFamily.interRegular,
      fontSize: FontSize.sizeXXS,
      textAlign: "center",
      lineHeight: LineHeight.lineHeightSmall,
      fontWeight: "400",
      
    },
    percentageWrapper: {
      backgroundColor: Colors.primary000,
      borderRadius: 999,
      alignSelf: "center",
      justifyContent: "center",
    },
    percentageText: {
      color: Colors.primary100,
      fontFamily: FontFamily.interRegular,
      fontSize: FontSize.sizeXS,
      textAlign: "center",
      lineHeight: LineHeight.lineHeightSmall,
      fontWeight: "600",
      paddingHorizontal: 10,
      paddingVertical: 14,
    },
    descriptionWrapper: {
      flexDirection: "row",
      paddingTop: 10,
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
      flexShrink: 1,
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
      paddingVertical: 2,
      paddingRight: 10,
      marginLeft: 10,
    },
  });
