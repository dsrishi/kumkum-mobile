import {
  Colors,
  FontFamily,
  FontSize,
  LineHeight,
} from "../../../../../globalStyles";
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from "react-native";

interface Styles {
  modalContainer: ViewStyle;
  headingText: TextStyle;
  headingBioText: TextStyle;
  cancel: TextStyle;
  radioButtonItemWrapper: ViewStyle;
  radioButtonText: TextStyle;
  subHeading: TextStyle;

  dropdown: ViewStyle;
  placeholderStyle: TextStyle;
  selectedTextStyle: TextStyle;
  iconStyle: ImageStyle;
  inputSearchStyle: TextStyle;
  dropDownContainer: ViewStyle;
  dropDownText: TextStyle;
  inputWrapper: ViewStyle;
  datePickerView: ViewStyle;
}

export default (): Styles =>
  StyleSheet.create({
    modalContainer: {
      backgroundColor: Colors.secondary100,
      borderRadius: 10,
      marginHorizontal: 20,
      paddingHorizontal: 20,
      paddingVertical: 10,
      paddingTop: 26,
      borderWidth: 0.2,
      borderColor: Colors.primary300,
    },
    headingText: {
      fontFamily: FontFamily.interRegular,
      fontSize: FontSize.sizeMediumLarge,
      textAlign: "center",
      color: Colors.primary300,
      fontWeight: "700",
      lineHeight: LineHeight.lineHeightMedium,
      alignSelf: "flex-start",
    },
    headingBioText: {
      fontFamily: FontFamily.interRegular,
      fontSize: FontSize.sizeMediumLarge,
      color: Colors.primary300,
      fontWeight: "700",
      lineHeight: LineHeight.lineHeightMedium,
      alignSelf: "flex-end",
    },
    cancel: {
      fontFamily: FontFamily.interRegular,
      fontSize: FontSize.sizeSmall,
      color: Colors.primary1000,
      fontWeight: "600",
      lineHeight: LineHeight.lineHeightSmall,
      marginTop: 24,
      alignSelf: "center",
    },
    radioButtonItemWrapper: {
      flexDirection: "row",
      marginBottom: 10,
    },
    radioButtonText: {
      color: Colors.primary300,
      fontSize: FontSize.sizeSmall,
      fontFamily: FontFamily.interRegular,
      fontWeight: "400",
      paddingLeft: 10,
      alignSelf: "center",
    },
    subHeading: {
      fontFamily: FontFamily.interRegular,
      fontSize: FontSize.sizeSmall,
      color: Colors.primary300,
      fontWeight: "400",
      paddingLeft: 10,
    },

    dropdown: {
      height: 50,
      borderRadius: 8,
      borderBottomWidth: 1,
      borderColor: Colors.primary400,
      color: Colors.primary300,
    },
    icon: {
      marginRight: 5,
    },
    placeholderStyle: {
      fontFamily: FontFamily.interRegular,
      fontSize: FontSize.sizeSmall,
      color: Colors.primary600,
      fontWeight: "300",
      lineHeight: LineHeight.lineHeightXS,
      paddingLeft: 10,
    },
    selectedTextStyle: {
      fontFamily: FontFamily.interRegular,
      fontSize: FontSize.sizeSmall,
      color: Colors.primary600,
      fontWeight: "300",
      lineHeight: LineHeight.lineHeightXS,
      paddingLeft: 20,
    },
    iconStyle: {
      width: 20,
      height: 20,
    },
    inputSearchStyle: {
      color: "#fff",
      height: 40,
      fontSize: 16,
      borderRadius: 8,
    },
    dropDownContainer: {
      backgroundColor: Colors.primary900,
      borderRadius: 8,
      borderColor: Colors.primary400,
      borderWidth: 0.5,
      maxHeight: 200,
    },
    dropDownText: {
      fontFamily: FontFamily.interRegular,
      fontSize: FontSize.sizeSmall,
      color: Colors.primary500,
      fontWeight: "300",
      lineHeight: LineHeight.lineHeightSmall,
    },
    inputWrapper: {
      marginBottom: 20,
      paddingTop: 10,
    },
    datePickerView: {
      maxWidth: "100%",
      maxHeight: "100%",
      alignSelf: "center",
      paddingVertical: 0,
    },
  });
