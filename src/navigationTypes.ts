import { CompositeScreenProps } from "@react-navigation/native";
import { NativeStackScreenProps } from "@react-navigation/native-stack/lib/typescript/src/types";

export enum ScreenNames {
  SplashScreen = "SplashScreen",
  GetStartScreen = "GetStartScreen",
  LogInScreen = "LogInScreen",
  SignUpScreen = "SignUpScreen",
  RequestCodeScreen = "RequestCodeScreen",
  EnterOtpScreen = "EnterOtpScreen",
  ResetPasswordScreen = "ResetPasswordScreen",
}

export type AuthStackParamList = {
  [ScreenNames.SplashScreen]: undefined;
  [ScreenNames.GetStartScreen]: undefined;
  [ScreenNames.LogInScreen]: undefined;
  [ScreenNames.SignUpScreen]: undefined;
  [ScreenNames.RequestCodeScreen]:
    | {
        selectedEmail: string | undefined;
      }
    | undefined;
  [ScreenNames.EnterOtpScreen]:
    | {
        requestedEmail: string | undefined;
      }
    | undefined;
  [ScreenNames.ResetPasswordScreen]: undefined;
};

export type AuthStackScreenProps<T extends keyof AuthStackParamList> =
  NativeStackScreenProps<AuthStackParamList, T>;
