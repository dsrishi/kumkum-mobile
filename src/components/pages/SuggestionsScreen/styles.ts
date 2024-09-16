import { Colors, FontFamily, FontSize } from "../../../../globalStyles";
import {
  ImageStyle,
  Platform,
  StyleSheet,
  TextStyle,
  ViewStyle,
} from "react-native";

interface Styles {
  container: ViewStyle;
  gradientView: ViewStyle;
  innerGradientView: ImageStyle;
  topGradientView: ViewStyle;
  actionWrapper: ViewStyle;
  actionContainer: ViewStyle;
  emojiText: TextStyle;
  actionText: TextStyle;
  filterIconWrapper: ViewStyle;
}

export default (): Styles =>
  StyleSheet.create({
    container: {
      backgroundColor: Colors.primary900,
      flex: 1,
    },
    gradientView: {
      justifyContent: "center",
      alignItems: "center",
    },
    innerGradientView: {
      width: "100%",
      height: "100%",
    },
    topGradientView: {
      flex: 1,
      position: "absolute",
      top: Platform.OS === "ios" ? 80 : 50,
      width: "100%",
      bottom: 50,
      paddingHorizontal: 20,
    },
    actionWrapper: {
      flexDirection: "row",
      alignSelf: "center",
      justifyContent: "center",
    },
    actionContainer: {
      flexDirection: "column",
      alignSelf: "center",
      justifyContent: "center",
    },
    emojiText: {
      fontSize: 36,
      textAlign: "center",
    },
    actionText: {
      color: Colors.primary100,
      fontFamily: FontFamily.interRegular,
      fontSize: FontSize.sizeXXS,
      textAlign: "center",
      fontWeight: "600",
      lineHeight: 20,
    },
    filterIconWrapper: {
      alignSelf: "flex-end",
      backgroundColor: Colors.primary300,
      borderRadius: 12,
    },
  });
