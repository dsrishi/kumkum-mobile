import {
  Colors,
  FontFamily,
  FontSize,
  LineHeight,
} from "../../../../../globalStyles";
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from "react-native";

interface Styles {
  modalContainer: ViewStyle;
  modalInnerContainer: ViewStyle;
  imageView: ViewStyle;
  imageLayout: ImageStyle;
  supportText: TextStyle;
  buttonWrapper: ViewStyle;
}

export default (): Styles =>
  StyleSheet.create({
    modalContainer: {
      justifyContent: "flex-end",
      margin: 0,
    },
    modalInnerContainer: {
      flex: 1,
      maxHeight: "45%",
      backgroundColor: Colors.secondary100,
      borderTopLeftRadius: 16,
      borderTopRightRadius: 16,
      borderWidth: 1,
      borderTopColor: Colors.primary400,
      paddingTop: 40,
    },
    imageView: {
      flex: 1,
      justifyContent: "center",
      alignSelf: "center",
    },
    imageLayout: {
      width: 78,
      height: 78,
      alignSelf: "center",
      marginBottom: 30,
    },
    supportText: {
      fontSize: FontSize.sizeSmall,
      fontFamily: FontFamily.interRegular,
      color: Colors.primary300,
      fontWeight: "200",
      lineHeight: LineHeight.lineHeightSmall,
      textAlign: "center",
    },
    buttonWrapper: {
      flex: 1,
      paddingHorizontal: 25,
      paddingTop: 40,
    },
  });
