import { AuthStackScreenProps, ScreenNames } from "../../../navigationTypes";
import { Image, View } from "react-native";
import React, { FC, useEffect } from "react";

import AsyncStorage from "@react-native-async-storage/async-storage";
import LinearGradient from "react-native-linear-gradient";
import styles from "./styles";
import { supabase } from "../../../api/Supabase";
import { useNavigation } from "@react-navigation/native";
import { useGlobalContext } from "../../../context/globalStore";
import { getBucketFile } from "../../../services/ProfileServices/ProfileService";

const SplashScreen: FC = () => {
  const { gradientView, logoInnerView } = styles();

  const navigation =
    useNavigation<
      AuthStackScreenProps<ScreenNames.SplashScreen>["navigation"]
    >();

  const { clear } = useGlobalContext();

  useEffect(() => {
    const timer = setTimeout(async () => {
      const accessToken = await AsyncStorage.getItem("access_token");
      const refreshToken = await AsyncStorage.getItem("refresh_token");

      if (accessToken && refreshToken) {
        const { data, error } = await supabase.auth.setSession({
          access_token: accessToken,
          refresh_token: refreshToken,
        });

        if (error) {
          clear();
          navigation.navigate(ScreenNames.GetStartScreen);
        } else {
          navigation.navigate(ScreenNames.SuggestionsScreen);
        }
      } else {
        console.log("No session found");
        navigation.navigate(ScreenNames.GetStartScreen);
      }
    }, 4000);

    return () => clearTimeout(timer);
  }, [navigation]);

  return (
    <LinearGradient
      colors={["#330000", "#8E0000", "#FF0000"]}
      locations={[0.1977, 0.5991, 0.9886]}
      start={{ x: 0, y: 1 }}
      end={{ x: 1, y: 0 }}
      style={gradientView}
    >
      <Image
        style={logoInnerView}
        resizeMode="contain"
        source={require("../../../assets/newBrand/logo_with_typo_v2.png")}
      />
    </LinearGradient>
  );
};

export default SplashScreen;
