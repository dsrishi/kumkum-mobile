import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from "react-native";

import { Colors } from "../../../../../globalStyles";

interface Styles {
  addImageIconView: ViewStyle;
  addImageIconWrapper: ViewStyle;
  addImageWrapper: ViewStyle;
  addImageInnerWrapper: ViewStyle;
  imageView: ImageStyle;
  closeIconView: ViewStyle;
  editImageIconWrapper: ViewStyle;
  viewImageInnerWrapper: ViewStyle;
}

export default (): Styles =>
  StyleSheet.create({
    addImageIconView: {
      padding: 10,
    },
    addImageIconWrapper: {
      borderRadius: 999,
      alignSelf: "center",
      justifyContent: "center",
      backgroundColor: Colors.primary000,
    },
    addImageWrapper: {
      justifyContent: "center",
      paddingBottom: 10,
      marginLeft: 10,
    },
    addImageInnerWrapper: {
      borderColor: Colors.primary400,
      borderWidth: 1,
      borderRadius: 10,
      borderStyle: "dashed",
      height: 156,
      width: 156,
      backgroundColor: Colors.primary200,
      alignSelf: "center",
      justifyContent: "center",
    },
    imageView: {
      width: 154,
      height: 154,
      borderRadius: 10,
    },
    closeIconView: {
      position: "absolute",
      top: 5,
      right: 5,
      padding: 2,
      backgroundColor: Colors.primary000,
      borderRadius: 999,
    },
    editImageIconWrapper: {
      borderRadius: 999,
      alignSelf: "center",
      justifyContent: "center",
      backgroundColor: Colors.primary000,
      position: "absolute",
      bottom: 5,
      right: 5,
    },
    viewImageInnerWrapper: {
      borderColor: Colors.primary300,
      borderWidth: 1,
      borderRadius: 10,
      height: 156,
      width: 156,
      alignSelf: "center",
      justifyContent: "center",
    },
  });
