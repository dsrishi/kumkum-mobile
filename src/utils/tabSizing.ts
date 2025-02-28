import { Dimensions } from "react-native";

const { width, height } = Dimensions.get("window");

export const isTablet = width >= 600 && height >= 800;

export const responsivePaddingNumber = (mobilePadding: number) => {
  return isTablet ? mobilePadding + 20 : mobilePadding;
};

export const responsiveLineHeight = (mobileLineHeight: number) => {
  const tabletLineHeight = mobileLineHeight * 1.5;
  return !isTablet ? tabletLineHeight : mobileLineHeight;
};

export const responsiveFontSize = (mobileFontSize: number) => {
  const tabletFontSize = mobileFontSize * 1.5;
  return isTablet ? tabletFontSize : mobileFontSize;
};
