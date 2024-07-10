import { StyleSheet, ViewStyle } from "react-native";

import { Colors } from "../../../../../globalStyles";

interface Styles {
  notificationIconWrapper: ViewStyle;
}

export default (): Styles =>
  StyleSheet.create({
    notificationIconWrapper: {
      padding: 10,
      backgroundColor: Colors.primary400,
      width: 40,
      borderRadius: 12,
    },
  });
