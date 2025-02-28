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
  container: ViewStyle;
  containerWrapper: ViewStyle;
  imageWrapper: ViewStyle;
  image: ImageStyle;
  textWrapper: ViewStyle;
  nameText: TextStyle;
  messageText: TextStyle;
  timeAndCountWrapper: ViewStyle;
  timeText: TextStyle;
  countTextView: ViewStyle;
  countText: TextStyle;
  whiteLine: ViewStyle;
}

export default (): Styles =>
  StyleSheet.create({
    container: { paddingVertical: 10 },
    containerWrapper: {
      flexDirection: "row",
      paddingBottom: 15,
    },
    imageWrapper: {
      flex: 0.2,
    },
    image: {
      height: 50,
      width: 50,
      borderRadius: 50,
    },
    textWrapper: {
      flex: 0.7,
      flexDirection: "column",
      alignSelf: "center",
      paddingLeft: 10,
    },
    nameText: {
      fontFamily: FontFamily.interRegular,
      fontSize: FontSize.sizeSmall,
      color: Colors.primary300,
      lineHeight: LineHeight.lineHeightSmall,
      textAlign: "left",
      paddingBottom: 7,
      fontWeight: "600",
    },
    messageText: {
      fontFamily: FontFamily.interRegular,
      fontSize: FontSize.sizeXS,
      color: Colors.primary300,
      fontWeight: "200",
      lineHeight: LineHeight.lineHeightSmall,
      textAlign: "left",
    },
    timeAndCountWrapper: {
      flex: 0.2,
      flexDirection: "column",
      alignSelf: "center",
      paddingLeft: 20,
    },
    timeText: {
      fontFamily: FontFamily.interRegular,
      fontSize: FontSize.sizeXS,
      color: Colors.primary300,
      fontWeight: "200",
      lineHeight: LineHeight.lineHeightSmall,
      paddingBottom: 7,
    },
    countTextView: {
      backgroundColor: Colors.secondary000,
      borderRadius: 50,
      width: 20,
      height: 20,
      alignItems: "center",
      marginLeft: 10,
    },
    countText: {
      fontFamily: FontFamily.interRegular,
      fontSize: FontSize.sizeXXS,
      color: Colors.primary900,
      fontWeight: "600",
      lineHeight: LineHeight.lineHeightSmall,
    },
    whiteLine: {
      borderWidth: 0.6,
      borderColor: Colors.primary400,
    },
  });
