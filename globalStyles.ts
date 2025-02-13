import { Dimensions } from "react-native";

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
  sizeXXXS: 8,
  sizeXXS: 10,
  sizeXS: 12,
  sizeSmall: 14,
  sizeMedium: 16,
  sizeMediumLarge: 20,
  sizeLarge: 24,
  size50XL: 62,
  size64XL: 64,
};

export const windowWidth = Dimensions.get("window").width;
