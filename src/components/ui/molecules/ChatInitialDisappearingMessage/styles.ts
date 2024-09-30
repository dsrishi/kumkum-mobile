import { Colors, FontFamily, FontSize } from "../../../../../globalStyles";
import { StyleSheet, TextStyle, ViewStyle } from "react-native";

interface Styles {
  disappearingMsg: TextStyle;
  disappearingMsgView: ViewStyle;
  personalInfoView: ViewStyle;
  personalInfoInnerView: ViewStyle;
  personalInfoHeadingWrapper: ViewStyle;
  personalInfoHeading: TextStyle;
  personalInfoDescription: TextStyle;
}

export default (): Styles =>
  StyleSheet.create({
    disappearingMsgView: {
      marginTop: 10,
    },
    disappearingMsg: {
      fontFamily: FontFamily.interRegular,
      fontSize: FontSize.sizeXXS,
      color: Colors.primary300,
      fontWeight: "200",
      lineHeight: 12,
      textAlign: "center",
    },
    personalInfoView: {
      backgroundColor: "#FF4D4F80",
      borderColor: Colors.primary000,
      borderWidth: 1,
      borderRadius: 20,
      marginTop: 15,
    },
    personalInfoInnerView: {
      alignSelf: "center",
      padding: 15,
    },
    personalInfoHeadingWrapper: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      marginBottom: 5,
    },
    personalInfoHeading: {
      fontFamily: FontFamily.interRegular,
      fontSize: FontSize.sizeSmall,
      color: Colors.primary300,
      fontWeight: "700",
      lineHeight: 24,
      paddingLeft: 5,
    },
    personalInfoDescription: {
      fontFamily: FontFamily.interRegular,
      fontSize: FontSize.sizeXS,
      color: Colors.primary300,
      fontWeight: "300",
      lineHeight: 16,
      textAlign: "center",
    },
  });
