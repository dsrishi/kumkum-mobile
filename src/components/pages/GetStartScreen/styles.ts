import {
  Colors,
  FontFamily,
  FontSize,
  LineHeight,
} from "../../../../globalStyles";
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from "react-native";

interface Styles {
  container: ViewStyle;
  innerContainer: ViewStyle;
  collageImageView: ViewStyle;
  collageImage: ImageStyle;
  headingAndDescription: ViewStyle;
  heading: TextStyle;
  Description: TextStyle;
  buttonSetOuterView: ViewStyle;
  buttonSetInnerView: ViewStyle;
  ActiveButton: ViewStyle;
  ActiveButtonText: TextStyle;
  disabledButton: ViewStyle;
  disabledButtonText: TextStyle;
  gradientView: ViewStyle;
}

export default (height: number): Styles =>
  StyleSheet.create({
    container: {
      backgroundColor: Colors.primary900,
      flex: 1,
      flexDirection: "column",
      justifyContent: "space-around",
    },
    innerContainer: {
      paddingHorizontal: 40,
      paddingTop: 60,
      flex: 1,
    },
    collageImageView: {
      flex: 4,
      alignItems: "center",
    },
    collageImage: {
      width: "100%",
      height: "100%",
    },
    headingAndDescription: {
      flex: 2,
      justifyContent: "center",
      alignItems: "center",
    },
    heading: {
      paddingTop: 10,
      fontSize: height > 800 ? FontSize.size64XL : 50,
      color: Colors.kPrimary000,
      lineHeight: height > 800 ? 56 : 44,
      fontFamily: FontFamily.interRegular,
      textAlign: "center",
      fontWeight: "800",
    },
    Description: {
      fontSize: FontSize.sizeSmall,
      color: Colors.primary100,
      lineHeight: LineHeight.lineHeightSmall,
      fontFamily: FontFamily.interRegular,
      textAlign: "center",
      fontWeight: "400",
      paddingHorizontal: 25,
    },
    buttonSetOuterView: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
      height: 56,
      paddingBottom: 50,
    },
    buttonSetInnerView: {
      flexDirection: "row",
      backgroundColor: Colors.primary200,
      borderRadius: 20,
      padding: 4,
    },
    ActiveButton: {
      flex: 1,
      backgroundColor: Colors.primary000,
      borderRadius: 16,
      justifyContent: "center",
      alignItems: "center",
      paddingVertical: 12,
    },
    ActiveButtonText: {
      color: Colors.primary100,
      fontSize: FontSize.sizeMediumLarge,
      fontWeight: "700",
      lineHeight: LineHeight.lineHeightMedium,
      fontFamily: FontFamily.interRegular,
    },
    disabledButton: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
      paddingVertical: 12,
    },
    disabledButtonText: {
      color: Colors.kPrimary000,
      fontSize: FontSize.sizeMediumLarge,
      fontWeight: "700",
      lineHeight: LineHeight.lineHeightMedium,
      fontFamily: FontFamily.interRegular,
    },
    gradientView: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
    },
  });
