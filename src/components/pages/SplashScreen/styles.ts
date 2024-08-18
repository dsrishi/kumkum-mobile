import { ImageStyle, StyleSheet, ViewStyle } from "react-native";

import { Colors } from "../../../../globalStyles";

interface Styles {
  container: ViewStyle;
  gradientView: ViewStyle;
  innerGradientView: ImageStyle;
  logoInnerView: ImageStyle;
}

export default (): Styles =>
  StyleSheet.create({
    container: {
      backgroundColor: Colors.primary900,
      flex: 1,
    },
    gradientView: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
    },
    innerGradientView: {
      width: "100%",
      height: "100%",
    },
    logoInnerView: {
      position: "absolute",
      width: "40%",
      height: "30%",
    },
  });
