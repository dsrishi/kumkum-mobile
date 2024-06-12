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
  SelectEmailScreen = "SelectEmailScreen",
  VerifyEmailScreen = "VerifyEmailScreen",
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
  [ScreenNames.SelectEmailScreen]: undefined;
};

export type EmailVerificationStackParamList = {
  [ScreenNames.SignUpScreen]: undefined;
  [ScreenNames.SelectEmailScreen]: undefined;
  [ScreenNames.VerifyEmailScreen]:
    | {
        selectedEmail: string | undefined;
      }
    | undefined;
};

export type AuthStackScreenProps<T extends keyof AuthStackParamList> =
  NativeStackScreenProps<AuthStackParamList, T>;

export type EmailVerificationScreenProps<
  T extends keyof EmailVerificationStackParamList
> = NativeStackScreenProps<EmailVerificationStackParamList, T>;
