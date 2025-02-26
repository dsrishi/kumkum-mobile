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
  image: ImageStyle;
  container: ViewStyle;
  backIconWrapper: ViewStyle;
  iconView: ViewStyle;
  imageWrapper: ViewStyle;
  nameWrapper: ViewStyle;
  nameText: TextStyle;
  moreIconWrapper: ViewStyle;
  moreIconInnerWrapper: ViewStyle;
  moreIconView: ViewStyle;
  redLine: ViewStyle;
}

export default (): Styles =>
  StyleSheet.create({
    container: {
      flexDirection: "row",
    },
    backIconWrapper: {
      flex: 0.1,
      alignSelf: "center",
    },
    iconView: {
      alignSelf: "center",
    },
    image: {
      height: 50,
      width: 50,
      borderRadius: 50,
    },
    imageWrapper: {
      flex: 0.2,
    },
    nameWrapper: {
      flex: 0.5,
      alignSelf: "center",
    },
    nameText: {
      color: Colors.primary300,
      fontSize: FontSize.sizeMedium,
      fontFamily: FontFamily.interRegular,
      fontWeight: "600",
      lineHeight: LineHeight.lineHeightXS,
    },
    moreIconWrapper: {
      flex: 0.2,
      alignSelf: "center",
    },
    moreIconInnerWrapper: {
      backgroundColor: Colors.primary400,
      borderRadius: 12,
      alignSelf: "center",
    },
    moreIconView: {
      alignSelf: "center",
      padding: 10,
    },
    redLine: {
      marginTop: 10,
      borderWidth: 0.6,
      borderColor: Colors.primary000,
    },
  });
