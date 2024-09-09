import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from "react-native";
import { Colors } from "../../../../../../globalStyles";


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
      height: 102,
      width: 102,
      backgroundColor: Colors.primary200,
      alignSelf: "center",
      justifyContent: "center",
    },
    imageView: {
      width: 100,
      height: 100,
      borderRadius: 10,
    },
    closeIconView: {
      position: "absolute",
      top: 0,
      right: 0,
      padding: 10,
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
      height: 102,
      width: 102,
      alignSelf: "center",
      justifyContent: "center",
    },
  });
