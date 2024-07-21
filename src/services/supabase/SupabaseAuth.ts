import {
  GoogleSignin,
  statusCodes,
} from "@react-native-google-signin/google-signin";

import { GoogleAuth } from "../../constants";
import { supabase } from "../../api/Supabase";

//Authentication with email and password

export const signInWithEmail = async (email: string, password: string) => {
  const { data, error } = await supabase.auth.signInWithPassword({
    email: email,
    password: password,
  });
  return { data, error };
};

export const signUpWithEmail = async (email: string, password: string) => {
  const {
    data: { user },
    error,
  } = await supabase.auth.signUp({
    email: email,
    password: password,
  });

  return { user, error };
};

export const sendOTPForEmailVerification = async (email: string) => {
  const { data, error } = await supabase.auth.signInWithOtp({
    email: email,
    options: {
      shouldCreateUser: false,
    },
  });

  return { data, error };
};

export const verifyOTPForEmailVerification = async (
  email: string,
  token: string
) => {
  const { data, error } = await supabase.auth.verifyOtp({
    email: email,
    token: token,
    type: "email",
  });

  return { data, error };
};

//Authentication with phone and password

export const signInWithPhone = async (phone: string, password: string) => {
  const { data, error } = await supabase.auth.signInWithPassword({
    phone: phone,
    password: password,
  });
  return { data, error };
};

export const signUpWithPhone = async (phone: string, password: string) => {
  const {
    data: { user },
    error,
  } = await supabase.auth.signUp({
    phone: phone,
    password: password,
  });

  console.log(user, error);

  return { user, error };
};

export const sendOTPForPhoneVerification = async (phone: string) => {
  const { data, error } = await supabase.auth.signInWithOtp({
    phone: phone,
    options: {
      shouldCreateUser: false,
    },
  });

  return { data, error };
};

export const verifyOTPForPhoneVerification = async (
  phone: string,
  token: string
) => {
  const { data, error } = await supabase.auth.verifyOtp({
    phone: phone,
    token: token,
    type: "sms",
  });

  return { data, error };
};

//Password Reset

export const sendPasswordResetEmail = async (email: string) => {
  const { data, error } = await supabase.auth.resetPasswordForEmail(email);

  return { data, error };
};

export const verifyCodeForPasswordRecover = async (
  email: string,
  token: string
) => {
  const { data, error } = await supabase.auth.verifyOtp({
    email: email,
    token: token,
    type: "email",
  });

  return { data, error };
};

export const updatePassword = async (newPassword: string) => {
  const { data, error } = await supabase.auth.updateUser({
    password: newPassword,
  });

  return { data, error };
};

//Authentication with Google

export const signInWithGoogle = async () => {
  GoogleSignin.configure({
    //scopes: ["https://www.googleapis.com/auth/drive.readonly"],
    webClientId: GoogleAuth.CLIENT_ID_IOS,
  });

  try {
    await GoogleSignin.hasPlayServices();
    const userInfo = await GoogleSignin.signIn();
    console.log(userInfo);
    if (userInfo.idToken) {
      const { data, error } = await supabase.auth.signInWithIdToken({
        provider: "google",
        token: userInfo.idToken,
      });
      console.log(error, data);
    } else {
      throw new Error("no ID token present!");
    }
  } catch (error: any) {
    console.log(error);
    if (error.code === statusCodes.SIGN_IN_CANCELLED) {
      // user cancelled the login flow
    } else if (error.code === statusCodes.IN_PROGRESS) {
      // operation (e.g. sign in) is in progress already
    } else if (error.code === statusCodes.PLAY_SERVICES_NOT_AVAILABLE) {
      // play services not available or outdated
    } else {
      // some other error happened
    }
  }
};

//Authentication with Facebook
export const signInWithFacebook = async () => {
  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: "facebook",
  });

  return { data, error };
};
