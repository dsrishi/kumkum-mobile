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
  chatWrapper: ViewStyle;
  image: ImageStyle;
  chatText: TextStyle;
  chatTextWrapper: ViewStyle;
  userChatWrapper: ViewStyle;
  userChatTextWrapper: ViewStyle;
  userChatText: TextStyle;
}

export default (): Styles =>
  StyleSheet.create({
    container: {
      marginTop: 3,
    },
    chatWrapper: {
      flexDirection: "row",
      alignSelf: "flex-start",
    },
    image: {
      height: 30,
      width: 30,
      borderRadius: 50,
    },
    chatText: {
      fontFamily: FontFamily.interRegular,
      fontSize: FontSize.sizeSmall,
      color: Colors.primary300,
      fontWeight: "300",
      lineHeight: LineHeight.lineHeightSmall,
      paddingVertical: 5,
      paddingHorizontal: 15,
    },
    chatTextWrapper: {
      backgroundColor: Colors.primary400,
      borderTopLeftRadius: 12,
      borderTopRightRadius: 12,
      borderBottomRightRadius: 12,
      marginLeft: 10,
    },
    userChatWrapper: {
      flexDirection: "column",
      alignSelf: "flex-end",
      marginTop: 5,
    },
    userChatTextWrapper: {
      backgroundColor: Colors.primary000,
      borderTopLeftRadius: 12,
      borderTopRightRadius: 12,
      borderBottomLeftRadius: 12,
      marginRight: 10,
    },
    userChatText: {
      fontFamily: FontFamily.interRegular,
      fontSize: FontSize.sizeSmall,
      color: Colors.primary300,
      fontWeight: "400",
      lineHeight: LineHeight.lineHeightSmall,
      paddingVertical: 5,
      paddingHorizontal: 15,
    },
  });
