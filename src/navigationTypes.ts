import { CompositeScreenProps } from "@react-navigation/native";
import { NativeStackScreenProps } from "@react-navigation/native-stack/lib/typescript/src/types";

export enum ScreenNames {
  SplashScreen = "SplashScreen",
  GetStartScreen = "GetStartScreen",
}

export type AuthStackParamList = {
  [ScreenNames.SplashScreen]: undefined;
  [ScreenNames.GetStartScreen]: undefined;
};

export type AuthStackScreenProps<T extends keyof AuthStackParamList> =
  NativeStackScreenProps<AuthStackParamList, T>;
