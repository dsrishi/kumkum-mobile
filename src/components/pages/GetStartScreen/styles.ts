import { Colors, FontFamily, FontSize } from "../../../../globalStyles";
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
}

export default (): Styles =>
  StyleSheet.create({
    container: {
      backgroundColor: Colors.primary900,
      flex: 1,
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
      fontSize: FontSize.size50XL,
      color: Colors.primary000,
      lineHeight: 56,
      fontFamily: FontFamily.interRegular,
      textAlign: "center",
      fontWeight: "800",
    },
    Description: {
      fontSize: FontSize.sizeSmall,
      color: Colors.primary100,
      lineHeight: 20,
      fontFamily: FontFamily.interRegular,
      textAlign: "center",
      fontWeight: "400",
      paddingHorizontal: 35,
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
      fontSize: FontSize.sizeMedium,
      fontWeight: "700",
      lineHeight: 20.16,
      fontFamily: FontFamily.interRegular,
    },
    disabledButton: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
      paddingVertical: 12,
    },
    disabledButtonText: {
      color: Colors.primary000,
      fontSize: FontSize.sizeMedium,
      fontWeight: "700",
      lineHeight: 20.16,
      fontFamily: FontFamily.interRegular,
    },
  });
