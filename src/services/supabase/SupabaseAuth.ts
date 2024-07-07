import { supabase } from "../../api/Supabase";

//Authentication with email and password

export const signInWithEmail = async (email: string, password: string) => {
  const { error } = await supabase.auth.signInWithPassword({
    email: email,
    password: password,
  });
};

export const signUpWithEmail = async (email: string, password: string) => {
  const {
    data: { session },
    error,
  } = await supabase.auth.signUp({
    email: email,
    password: password,
  });

  console.log(session);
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
  const { error } = await supabase.auth.signInWithPassword({
    phone: phone,
    password: password,
  });
};

export const signUpWithPhone = async (phone: string, password: string) => {
  const {
    data: { session },
    error,
  } = await supabase.auth.signUp({
    phone: phone,
    password: password,
  });

  console.log(session);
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
  console.log(email);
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
