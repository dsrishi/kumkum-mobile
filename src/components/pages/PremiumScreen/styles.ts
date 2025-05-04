import {
  Colors,
  FontFamily,
  FontSize,
  LineHeight,
} from "../../../../globalStyles";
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
  headingWrapper: ViewStyle;
  heading: TextStyle;
  innerContainer: ViewStyle;
  tabContainer: ViewStyle;
  tab: ViewStyle;
  activeTab: ViewStyle;
  inactiveText: TextStyle;
  activeText: TextStyle;
  tabContentContainer: ViewStyle;
  contentContainerView: ViewStyle;
  contentTextItemWrapper: ViewStyle;
  contentText: TextStyle;
  premiumButton: ViewStyle;
  buttonText: TextStyle;
  subscribeContentWrapper: ViewStyle;
  iconText: TextStyle;
  priceText: TextStyle;
  periodText: TextStyle;
}

export default (selectedTab: string): Styles =>
  StyleSheet.create({
    container: {
      backgroundColor: Colors.primary900,
      // flex: 1,
      paddingTop: Platform.OS === "ios" ? "10%" : "8%",
      paddingBottom: "5%",
      height: "100%",
    },
    gradientView: {
      justifyContent: "center",
      alignItems: "center",
    },
    innerGradientView: {
      width: "100%",
      height: "100%",
      justifyContent: "space-between",
    },
    topGradientView: {
      flex: 1,
      // position: "absolute",
      // top: Platform.OS === "ios" ? 90 : 50,
      width: "100%",
      // bottom: 50,
      paddingHorizontal: 20,
      flexDirection: "column",
      justifyContent: "space-between",
    },
    headingWrapper: {
      marginHorizontal: 10,
      marginTop: 10,
      alignSelf: "center",
    },
    heading: {
      fontFamily: FontFamily.interRegular,
      fontWeight: "700",
      fontSize: FontSize.sizeLarge,
      lineHeight: LineHeight.lineHeightMediumLarge,
      color: Colors.primary300,
      textAlign: "center",
    },
    innerContainer: {
      // paddingTop: 40,
      // paddingHorizontal: 4.5,
      borderRadius: 15,
      width: "100%", // Better for most screens
      alignSelf: "center",
      zIndex: 1,
    },
    tabContainer: {
      flexDirection: "row",
      justifyContent: "space-between",
      borderRadius: 10,
      // padding: 4,
    },
    tab: {
      flex: 1,
      paddingVertical: 10,
      alignItems: "center",
    },
    activeTab: {
      backgroundColor: Colors.primary400, // Slightly darker for active tab
      borderTopLeftRadius: 10,
      borderTopRightRadius: 10,
      borderTopWidth: 0.7,
      borderLeftWidth: 0.7,
      borderRightWidth: 0.7,
      borderColor: Colors.primary600,
    },
    inactiveText: {
      fontFamily: FontFamily.interRegular,
      color: Colors.primary300,
      fontSize: FontSize.sizeSmall,
      fontWeight: "400",
      lineHeight: LineHeight.lineHeightSmall,
    },
    activeText: {
      fontFamily: FontFamily.interRegular,
      color: Colors.primary300,
      fontSize: FontSize.sizeSmall,
      fontWeight: "400",
      lineHeight: LineHeight.lineHeightSmall,
    },
    tabContentContainer: {
      // paddingRight: 25.8,
      // paddingLeft: 26,
      borderBottomLeftRadius: 10,
      borderBottomRightRadius: 10,
      borderTopRightRadius: selectedTab === "Free" ? 10 : 0,
      borderTopLeftRadius: selectedTab === "Premium" ? 10 : 0,
      marginTop: 0,
      zIndex: 1,
    },
    contentContainerView: {
      backgroundColor: Colors.primary400,
      borderBottomWidth: 0.7,
      borderLeftWidth: 0.7,
      borderRightWidth: 0.7,
      borderColor: Colors.primary600,
      borderBottomLeftRadius: 10,
      borderBottomRightRadius: 10,
      borderTopRightRadius: selectedTab === "Free" ? 10 : 0,
      borderTopLeftRadius: selectedTab === "Premium" ? 10 : 0,
    },
    contentTextItemWrapper: {
      flexDirection: "row",
      paddingHorizontal: 20,
      paddingVertical: 10,
    },
    contentText: {
      fontFamily: FontFamily.interRegular,
      color: Colors.primary300,
      fontSize: FontSize.sizeXS,
      fontWeight: "300",
      lineHeight: LineHeight.lineHeightSmall,
      paddingLeft: 10,
    },
    premiumButton: {
      paddingVertical: 8,
      paddingHorizontal: 20,
      borderRadius: 10,
      alignSelf: "center",
      marginBottom: 20,
      backgroundColor: Colors.primary000,
    },
    buttonText: {
      fontFamily: FontFamily.interRegular,
      color: Colors.primary300,
      fontSize: FontSize.sizeSmall,
      fontWeight: "700",
      lineHeight: LineHeight.lineHeightXS,
      textAlign: "center",
    },
    subscribeContentWrapper: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "flex-start",
      padding: 20,
      backgroundColor: Colors.primary400,
      borderColor: Colors.primary600,
      borderWidth: 0.7,
      borderRadius: 10,
      marginTop: 0,
      marginBottom: 0,
    },
    iconText: {
      fontSize: 32,
      textAlign: "center",
      marginBottom: 5,
    },
    priceText: {
      fontFamily: FontFamily.interRegular,
      fontSize: FontSize.sizeMediumLarge,
      fontWeight: "600",
      lineHeight: LineHeight.lineHeightMedium,
      color: Colors.primary300,
      textAlign: "center",
      marginBottom: 2,
    },
    periodText: {
      fontFamily: FontFamily.interRegular,
      fontSize: FontSize.sizeXS,
      fontWeight: "300",
      lineHeight: LineHeight.lineHeightSmall,
      color: Colors.primary300,
      textAlign: "center",
    },
  });
