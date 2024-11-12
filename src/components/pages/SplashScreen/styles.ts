import { ImageStyle, StyleSheet, ViewStyle } from "react-native";

import { Colors } from "../../../../globalStyles";

interface Styles {
  gradientView: ViewStyle;
  logoInnerView: ImageStyle;
}

export default (): Styles =>
  StyleSheet.create({
    gradientView: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
    },
    logoInnerView: {
      alignItems: "center",
      width: "40%",
      height: "30%",
    },
  });
