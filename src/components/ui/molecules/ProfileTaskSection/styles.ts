import {
  Colors,
  FontFamily,
  FontSize,
  LineHeight,
} from "../../../../../globalStyles";
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from "react-native";

interface Styles {
  container: ViewStyle;
  profileTaskWrapper: ViewStyle;
  profileTaskHeading: TextStyle;
  profileTaskSubText: TextStyle;
  iconWrapper: ViewStyle;
  middleProfileTaskWrapper: ViewStyle;
  profileTaskContentWrapper: ViewStyle;
  profileTaskIconWrapper: ViewStyle;
}

export default (): Styles =>
  StyleSheet.create({
    container: {
      paddingHorizontal: 10,
      flex: 1,
    },
    profileTaskWrapper: {
      flexDirection: "row",
      paddingVertical: 10,
      flex: 1,
    },
    profileTaskHeading: {
      color: Colors.primary100,
      fontFamily: FontFamily.interRegular,
      fontSize: FontSize.sizeSmall,
      fontWeight: "600",
      lineHeight: LineHeight.lineHeightSmall,
    },
    profileTaskSubText: {
      color: Colors.primary600,
      fontFamily: FontFamily.interRegular,
      fontSize: FontSize.sizeXS,
      fontWeight: "200",
      lineHeight: LineHeight.lineHeightSmall,
      paddingRight: 40,
    },
    iconWrapper: {
      backgroundColor: Colors.primary400,
      borderRadius: 16,
      padding: 10,
      alignSelf: "center",
      justifyContent: "center",
    },
    middleProfileTaskWrapper: {
      flexDirection: "row",
      borderTopWidth: 0.6,
      borderBottomWidth: 0.6,
      borderColor: Colors.primary600,
      paddingVertical: 10,
    },
    profileTaskContentWrapper: {
      flex: 0.8,
    },
    profileTaskIconWrapper: {
      flex: 0.2,
      alignSelf: "center",
      justifyContent: "center",
    },
  });
