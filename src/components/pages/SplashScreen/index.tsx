import { AuthStackScreenProps, ScreenNames } from "../../../navigationTypes";
import { Image, View } from "react-native";
import React, { FC, useEffect } from "react";

import styles from "./styles";
import { useNavigation } from "@react-navigation/native";

const SplashScreen: FC = () => {
  const { container, gradientView, innerGradientView, logoInnerView } =
    styles();

  const navigation =
    useNavigation<
      AuthStackScreenProps<ScreenNames.SplashScreen>["navigation"]
    >();

  useEffect(() => {
    // Redirect to home screen after 3 seconds if token is not in async storage to login screen
    const timer = setTimeout(async () => {
      navigation.navigate(ScreenNames.GetStartScreen);
    }, 3000);

    return () => clearTimeout(timer); // Cleanup timer on unmount
  }, [navigation]);
  return (
    <View style={container}>
      <View style={gradientView}>
        <Image
          style={innerGradientView}
          resizeMode="cover"
          source={require("../../../assets/splash_gradient.png")}
        />
        <Image
          style={logoInnerView}
          resizeMode="center"
          source={require("../../../assets/logo_with_typo.png")}
        />
      </View>
    </View>
  );
};

export default SplashScreen;
