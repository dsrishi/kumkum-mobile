import { useState, useEffect } from "react";
import { Dimensions, PixelRatio } from "react-native";

const FIVE_INCHES_IN_PIXELS = 5 * 160; // 1 inch = 160 pixels (standard density)

export const useDeviceHeight = () => {
  const [isAboveFiveInches, setIsAboveFiveInches] = useState(false);

  useEffect(() => {
    const updateHeight = () => {
      const { height } = Dimensions.get("window");
      const heightInPixels = PixelRatio.getPixelSizeForLayoutSize(height);
      setIsAboveFiveInches(heightInPixels > FIVE_INCHES_IN_PIXELS);
    };

    // Initial check
    updateHeight();

    // Listen for dimension changes (e.g., rotation)
    const subscription = Dimensions.addEventListener("change", updateHeight);

    return () => {
      subscription.remove();
    };
  }, []);

  return {
    isAboveFiveInches,
    deviceHeight: Dimensions.get("window").height,
  };
};
