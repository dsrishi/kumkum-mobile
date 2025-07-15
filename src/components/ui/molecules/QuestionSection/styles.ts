import {
  Colors,
  FontFamily,
  FontSize,
  LineHeight,
} from "../../../../../globalStyles";
import {
  ImageStyle,
  Platform,
  StyleSheet,
  TextStyle,
  ViewStyle,
} from "react-native";

interface Styles {
  container: ViewStyle;
  questionText: TextStyle;
  optionsWrapper: ViewStyle;
  optionText: TextStyle;
  optionContainer: ViewStyle;
  questionContainer: ViewStyle;
  selectedOptionText: TextStyle;
  selectedOptionContainer: ViewStyle;
  toggleWrapper: ViewStyle;
  toggleText: TextStyle;
  toggleView: ViewStyle;
}

export default (): Styles =>
  StyleSheet.create({
    container: {
      flex: 1,
    },
    questionText: {
      fontFamily: FontFamily.interRegular,
      fontSize: FontSize.sizeSmall,
      color: Colors.primary300,
      fontWeight: "400",
      paddingVertical: 10,
    },
    optionsWrapper: {
      paddingTop: 10,
      flexDirection: "row",
      marginBottom: 8,
      justifyContent: "space-between",
    },
    optionText: {
      fontFamily: FontFamily.interRegular,
      fontSize: FontSize.sizeXS,
      color: Colors.primary300,
      fontWeight: "300",
      lineHeight: LineHeight.lineHeightSmall,
      paddingVertical: 10,
      textAlign: "center",
    },
    selectedOptionText: {
      fontFamily: FontFamily.interRegular,
      fontSize: FontSize.sizeXS,
      color: Colors.primary300,
      fontWeight: "300",
      lineHeight: LineHeight.lineHeightSmall,
      paddingVertical: 10,
      textAlign: "center",
    },
    optionContainer: {
      flex: 1,
      backgroundColor: Colors.primary400,
      borderRadius: 50,
      borderWidth: 0.5,
      borderColor: Colors.primary600,
      alignItems: "center",
      justifyContent: 'center',
      paddingHorizontal: 5,
      marginHorizontal: 2,
    },
    selectedOptionContainer: {
      backgroundColor: Colors.primary600,
      borderRadius: 50,
      borderWidth: 0.5,
      borderColor: Colors.primary600,
    },
    questionContainer: {
      marginBottom: 20,
    },
    toggleWrapper: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
    },
    toggleText: {
      fontFamily: FontFamily.interRegular,
      fontSize: FontSize.sizeXS,
      color: Colors.primary500,
      fontWeight: "200",
      lineHeight: LineHeight.lineHeightSmall,
    },
    toggleView: {
      transform: [
        { scaleX: Platform.OS === "ios" ? 0.6 : 1 },
        { scaleY: Platform.OS === "ios" ? 0.6 : 1 },
      ],
      borderColor: Colors.primary600,
      borderWidth: 1,
      borderRadius: 15,
    },
  });
