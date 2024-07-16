import { Colors, FontFamily, FontSize } from "../../../../../globalStyles";
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from "react-native";

interface Styles {
  container: ViewStyle;
  innerContainer: ViewStyle;
  menuItemWrapper: ViewStyle;
  menuText: TextStyle;
  selectedMenuItemWrapper: ViewStyle;
}

export default (): Styles =>
  StyleSheet.create({
    container: {
      backgroundColor: Colors.primary400,
      borderColor: Colors.primary600,
      borderWidth: 0.6,
      borderRadius: 16,
      paddingHorizontal: 10,
      flex: 1,
    },
    innerContainer: {
      flex: 1,
      flexDirection: "row",
      justifyContent: "space-between",
      paddingVertical: 10,
    },
    menuItemWrapper: {
      flexDirection: "column",
      alignItems: "center",
      paddingHorizontal: 12,
      paddingVertical: 8,
    },
    menuText: {
      color: Colors.primary100,
      fontFamily: FontFamily.interRegular,
      fontSize: FontSize.sizeXXS,
      fontWeight: "400",
      lineHeight: 12.6,
      paddingTop: 5,
    },
    selectedMenuItemWrapper: {
      flexDirection: "column",
      alignItems: "center",
      paddingHorizontal: 12,
      paddingVertical: 8,
      backgroundColor: Colors.primary000,
      borderRadius: 10,
    },
  });
