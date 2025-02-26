import {
  Colors,
  FontFamily,
  FontSize,
  LineHeight,
} from "../../../../../globalStyles";
import {
  Dimensions,
  ImageStyle,
  StyleSheet,
  TextStyle,
  ViewStyle,
} from "react-native";
import { responsiveLineHeight } from "../../../../utils/tabSizing";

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
      // paddingHorizontal: 10,
      width: "100%",
    },
    innerContainer: {
      display: "flex",
      flexDirection: "row",
      justifyContent: "space-around",
      paddingVertical: "3%",
    },
    menuItemWrapper: {
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      gap: 10,
      // paddingHorizontal: 12,
      // paddingVertical: 8,
      paddingHorizontal: "2%",
      paddingVertical: "2%",
    },
    menuText: {
      color: Colors.primary100,
      fontFamily: FontFamily.interRegular,
      fontSize: FontSize.sizeXXS,
      fontWeight: "400",
      lineHeight: responsiveLineHeight(12.6),
      // paddingTop: 5,
      width: "100%",
      textAlign: "center",
    },
    selectedMenuItemWrapper: {
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      // paddingHorizontal: 12,
      // paddingVertical: 8,
      paddingHorizontal: "2%",
      paddingVertical: "2%",
      backgroundColor: Colors.primary000,
      borderRadius: 10,
      gap: 10,
    },
  });
