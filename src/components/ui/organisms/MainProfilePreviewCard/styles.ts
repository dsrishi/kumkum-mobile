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
  bottomActionsContainer: ViewStyle;
}

export default (width: number, height: number): Styles =>
  StyleSheet.create({
    modalContainer: {
      backgroundColor: Colors.secondary100,
      borderRadius: 10,
      borderWidth: height > 800 ? 0.2 : 0.3,
      borderColor: Colors.primary300,
      minHeight: "auto", // Removed fixed height
      // minHeight: Math.min(height - 250, 500), // Responsive height
      width: "100%",
      padding: 0, // Remove padding to fix image gap
      overflow: "hidden", // Ensures content stays within border radius
      marginBottom: 10, // Reduced space between card and action buttons
    },
    modalWrapper: {
      alignSelf: "center",
      justifyContent: "center",
      width: "100%",
      padding: 0, // Remove parent padding
      paddingBottom: height > 800 ? 15 : 12, // Reduced padding at bottom of card
    },
    imageContainer: {
      // Adjust height based on screen size - smaller for small screens
      height: height > 800 ? height * 0.38 : height * 0.3, // Further reduced height for small screens
      width: "100%",
      borderTopLeftRadius: 10,
      borderTopRightRadius: 10,
    },
    imageContentContainer: {
      flexDirection: "row",
      position: "absolute",
      bottom: 0,
      justifyContent: "space-between",
      alignItems: "center",
      width: "100%",
      zIndex: 10,
      elevation: 10,
      paddingHorizontal: height > 800 ? 20 : 10,
      paddingVertical: height > 800 ? 8 : 5,
      backgroundColor: "rgba(0,0,0,0.5)",
    },
    contentTitleText: {
      color: Colors.primary100,
      fontFamily: FontFamily.interRegular,
      fontSize: height > 800 ? FontSize.sizeMediumLarge : FontSize.sizeSmall,
      textAlign: "left",
      fontWeight: "700",
    },
    subContentText: {
      color: Colors.primary100,
      fontFamily: FontFamily.interRegular,
      fontSize:
        height > 800 ? FontSize.sizeXS : FontSize.sizeExtraExtraExtraSmall,
      textAlign: "center",
      fontWeight: "400",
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
      fontSize:
        height > 800 ? FontSize.sizeXS : FontSize.sizeExtraExtraExtraSmall,
      textAlign: "center",
      lineHeight: LineHeight.lineHeightSmall,
      fontWeight: "bold",
      paddingHorizontal: height > 800 ? 10 : 10,
      paddingVertical: height > 800 ? 5 : 3,
    },
    descriptionWrapper: {
      flexDirection: "row",
      marginTop: height > 800 ? 15 : 6,
      marginHorizontal: height > 800 ? 15 : 12,
      alignSelf: "flex-start",
    },
    descriptionText: {
      color: Colors.primary100,
      fontFamily: FontFamily.interRegular,
      fontSize:
        height > 800
          ? height > 800
            ? FontSize.sizeXS
            : FontSize.sizeExtraExtraExtraSmall
          : FontSize.sizeExtraExtraExtraSmall,
      fontWeight: "300",
      lineHeight:
        height > 800 ? LineHeight.lineHeightXS : LineHeight.lineHeightXS * 0.9,
      paddingLeft: height > 800 ? 10 : 5,
      paddingRight: height > 800 ? 20 : 15,
    },
    detailRowWrapper: {
      flexDirection: "row",
      paddingTop: height > 800 ? 10 : 4,
      paddingHorizontal: height > 800 ? 15 : 10,
      alignSelf: "flex-start",
      width: "100%",
    },
    detailRowInnerWrapperLeft: {
      flex: 0.5,
      flexDirection: "row",
      justifyContent: "flex-start",
      alignItems: "center",
    },
    detailRowInnerWrapperRight: {
      flex: 0.5,
      flexDirection: "row",
      justifyContent: "flex-start",
      alignItems: "center",
    },
    detailsText: {
      color: Colors.primary100,
      fontFamily: FontFamily.interRegular,
      fontSize:
        height > 800
          ? height > 800
            ? FontSize.sizeXXS
            : FontSize.sizeExtraExtraExtraSmall
          : FontSize.sizeExtraExtraExtraSmall,
      fontWeight: "300",
      lineHeight:
        height > 800
          ? LineHeight.lineHeightSmall
          : LineHeight.lineHeightSmall * 0.9,
      paddingLeft: height > 800 ? 10 : 5,
      textAlign: "left",
      flexShrink: 1, // Allows text to shrink if needed
    },
    textButton: {
      backgroundColor: Colors.primary000,
      borderRadius: 10,
      paddingVertical: height > 800 ? 5 : 2,
      paddingHorizontal: height > 800 ? 10 : 4,
      marginLeft: height > 800 ? 10 : 3,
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
      justifyContent: "space-around", // Even spacing between emojis
      width: "100%",
      position: "relative", // Changed from absolute to relative
      paddingVertical: 5, // Add some vertical padding
    },
    actionContainer: {
      flexDirection: "column",
      alignItems: "center", // Center emojis and text
      justifyContent: "center",
      width: height > 800 ? "24%" : "23%", // Fixed width percentages for even spacing
      padding: 0,
    },
    emojiText: {
      fontSize: height > 800 ? 28 : 24, // Slightly larger emoji size
      textAlign: "center",
      marginBottom: 2, // Add some space between emoji and text
    },
    actionText: {
      color: Colors.primary100,
      fontFamily: FontFamily.interRegular,
      fontSize:
        height > 800
          ? height > 800
            ? FontSize.sizeXXS
            : FontSize.sizeExtraExtraExtraSmall
          : FontSize.sizeExtraExtraExtraSmall,
      textAlign: "center",
      fontWeight: "600",
      lineHeight: LineHeight.lineHeightSmall,
    },
    bottomActionsContainer: {
      width: "100%",
      flexDirection: "row",
      justifyContent: "space-around",
      alignItems: "center",
      paddingTop: 5,
      paddingBottom: 5,
    },
  });
