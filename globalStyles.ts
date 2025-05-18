import { Dimensions } from "react-native";
import {
  responsiveFontSize,
  responsiveLineHeight,
} from "./src/utils/tabSizing";

/* Colors */
export const Colors = {
  primary000: "#FE0000",
  primary100: "#F6F6F6",
  primary200: "#FFFFFF1A",
  primary300: "#FFFFFF",
  primary400: "#FFFFFF26",
  primary500: "#FAFAFA",
  primary600: "#FFFFFF7A",
  primary900: "#0F131E",
  primary1000: "#F49899",
  primary1100: "#FF4D4F",

  secondary000: "#00FF19",
  secondary100: "#1c1c1c",
  secondary200: "#ffcc00",
  secondary300: "#ff3300",

  //new branding colors
  kPrimary000: "#FFFFFF",
};

/* fonts */
export const FontFamily = {
  interRegular: "Sora-ExtraLight", //Figtree
  SoraBold: "Sora-Bold",
};

/* font sizes */
export const FontSize = {
  sizeMicro: responsiveFontSize(7),
  sizeExtraExtraExtraSmall: responsiveFontSize(8),
  sizeXXXS: responsiveFontSize(9),
  sizeXXS: responsiveFontSize(10),
  sizeXS: responsiveFontSize(12),
  sizeSmall: responsiveFontSize(14),
  sizeMedium: responsiveFontSize(16),
  sizeMediumLarge: responsiveFontSize(18),
  sizeLarge: responsiveFontSize(24),
  size50XL: responsiveFontSize(62),
  size64XL: responsiveFontSize(64),
};

//Creat a const ith line height for all fonts
export const LineHeight = {
  lineHeightXXXS: responsiveLineHeight(12), // for sizeExtraExtraExtraSmall
  lineHeightXXS: responsiveLineHeight(14), // for sizeXXS
  lineHeightXS: responsiveLineHeight(16), // for sizeXS
  lineHeightSmall: responsiveLineHeight(21), // for sizeSmall
  lineHeightMedium: responsiveLineHeight(24), // for sizeMedium
  lineHeightMediumLarge: responsiveLineHeight(28), // for sizeMediumLarge
  lineHeightLarge: responsiveLineHeight(32), // for sizeLarge
  lineHeight50XL: responsiveLineHeight(74), // for size50XL
  lineHeight64XL: responsiveLineHeight(76), // for size64XL
};

export const windowWidth = Dimensions.get("window").width;
