import "react-native-get-random-values";

import { AccessToken, LoginManager } from "react-native-fbsdk-next";
import {
  GoogleSignin,
  statusCodes,
} from "@react-native-google-signin/google-signin";

import AsyncStorage from "@react-native-async-storage/async-storage";
import Config from "react-native-config";
import { Platform } from "react-native";
import { UserIdentity } from "@supabase/supabase-js";
import appleAuth from "@invertase/react-native-apple-authentication";
import { sha256 } from "react-native-sha256";
import { supabase } from "../../api/Supabase";
import { v4 as uuidv4 } from "uuid";
import { ScreenNames } from "../../navigationTypes";

import dayjs from "dayjs";

//Authentication with email and password

export const signInWithEmail = async (email: string, password: string) => {
  const { data, error } = await supabase.auth.signInWithPassword({
    email: email?.trim()?.toLowerCase(),
    password: password,
  });

  return { data, error };
};

export const signUpWithEmail = async (email: string, password: string) => {
  const { data: profileData, error: profileError } = await supabase
    .from("profiles")
    .select("id")
    .eq("email", email?.trim()?.toLowerCase());

  if (profileError) {
    return { user: null, error: profileError };
  } else {
    if (profileData && profileData.length > 0 && profileData[0]?.id) {
      return { user: null, error: { message: "User already registered" } };
    } else {
      const {
        data: { user },
        error,
      } = await supabase.auth.signUp({
        email: email,
        password: password,
      });

      return { user, error };
    }
  }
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

  return { user, error };
};

export const updateUserPhone = async (phone: string) => {
  const { data, error } = await supabase.auth.updateUser({ phone: phone });
  return { data, error };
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

export const sendPasswordResetPhone = async (phone: string) => {
  // Using signInWithOtp for phone-based password reset
  const {data, error} = await supabase.auth.signInWithOtp({
    phone: phone,
    options: {
      shouldCreateUser: false,
    },
  });
  return {data, error};
}

export const phoneVerifyCodeForPasswordRecover = async (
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

export const changePassword = async (
  email: string | undefined,
  phone: string | undefined,
  oldPassword: string,
  newPassword: string
) => {
  try {
    // Step 1: Re-authenticate the user with the old password
    const { data: signInData, error: signInError } = email
      ? await supabase.auth.signInWithPassword({
          email,
          password: oldPassword,
        })
      : await supabase.auth.signInWithPassword({
          phone: phone ? phone : "",
          password: oldPassword,
        });

    if (signInError) {
      return {
        success: false,
        message: "Current password is incorrect. Please try again.",
      };
    }

    // Step 2: Update the password
    const { error: updateError } = await supabase.auth.updateUser({
      password: newPassword,
    });

    if (updateError) {
      return {
        success: false,
        message: "Failed to update password. Please try again later.",
      };
    }
    return { success: true, message: "Password updated successfully" };
  } catch (error: any) {
    return { success: false, message: error.message };
  }
};

//create a function is the session is valid or expired
export const isSessionValid = async () => {
  const { data, error } = await supabase.auth.getSession();
  if (error) {
    return false;
  }
  return data !== null ? true : false;
};

export const getAuthProviderByUser = async (id: string) => {
  let provider = "";
  if (!id) return provider;

  const {
    data: { user },
    error: providerError,
  } = await supabase.auth.admin.getUserById(id);

  if (!providerError && user) {
    provider = user.app_metadata?.providers || "";
  }

  return provider;
};

const googleAuth = async (
  id: string,
  access_token: string,
  refresh_token: string,
  givenName: string | null,
  familyName: string | null,
  isExist: boolean
) => {
  await AsyncStorage.setItem("user_token", id as string);
  await AsyncStorage.setItem("access_token", access_token || "");
  await AsyncStorage.setItem("google_first_name", givenName as string);
  await AsyncStorage.setItem("google_last_name", familyName as string);
  await AsyncStorage.setItem("refresh_token", refresh_token);
  await AsyncStorage.setItem("profile_percentage", "0" as string);
  // const created_at = dayjs(data.user.created_at).format(
  //   "YYYY-MM-DD HH:mm:ss"
  // );
  // const last_sign_in_at = dayjs(data.user.last_sign_in_at).format(
  //   "YYYY-MM-DD HH:mm:ss"
  // );
  // Check if user already exists by checking metadata or created_at timestamp
  if (!isExist) {
    // New user
    //navigationFunction(ScreenNames.SummaryScreen);
    return { screen: ScreenNames.SummaryScreen, error: null };
  } else {
    // Existing user
    //navigationFunction(ScreenNames.SuggestionsScreen);
    return { screen: ScreenNames.SuggestionsScreen, error: null };
  }
};

//Authentication with Google
export const signInWithGoogle = async (
  isSignUp: boolean
  // navigationFunction: (
  //   screen: ScreenNames.SummaryScreen | ScreenNames.SuggestionsScreen
  // ) => void
) => {
  GoogleSignin.configure({
    offlineAccess: true,
    webClientId: Config.WEB_CLIENT_ID,
    scopes: ["profile", "https://www.googleapis.com/auth/user.birthday.read"],
  });

  try {
    await GoogleSignin.hasPlayServices();
    const userInfo = await GoogleSignin.signIn();
    if (userInfo.idToken) {
      const { data, error } = await supabase.auth.signInWithIdToken({
        provider: "google",
        token: userInfo?.idToken!,
      });

      if (error) {
        console.error("Error signing in with Google:", error.message);
        return { user: null, error: error };
      } else {
        const { data: profileData, error: profileError } = await supabase
          .from("profiles")
          .select("id")
          .eq("email", data?.user?.email?.trim()?.toLowerCase());

        const providers =
          (await getAuthProviderByUser(profileData![0]?.id)) || null;
        const provider = providers
          ? providers?.includes("google")
            ? true
            : false
          : false;

        if (
          profileData &&
          profileData.length > 0 &&
          profileData[0]?.id &&
          provider
        ) {
          if (isSignUp) {
            return {
              screen: null,
              error: { message: "User already registered" },
            };
          } else {
            const res = await googleAuth(
              data?.user?.id,
              data?.session?.access_token!,
              data?.session?.refresh_token!,
              userInfo?.user?.givenName,
              userInfo?.user?.familyName,
              true
            );
            return res;
          }
        } else {
          const res = await googleAuth(
            data?.user?.id,
            data?.session?.access_token!,
            data?.session?.refresh_token!,
            userInfo?.user?.givenName,
            userInfo?.user?.familyName,
            false
          );
          return res;
        }
      }
    } else {
      throw new Error("no ID token present!");
    }
  } catch (error: any) {
    if (error.code === statusCodes.SIGN_IN_CANCELLED) {
      console.log("ERROR: SIGN_IN_CANCELLED");
    } else if (error.code === statusCodes.IN_PROGRESS) {
      console.log("ERROR: IN_PROGRESS");
    } else if (error.code === statusCodes.PLAY_SERVICES_NOT_AVAILABLE) {
      console.log("ERROR: PLAY_SERVICES_NOT_AVAILABLE");
    } else {
      console.log("ERROR: ", error);
    }
  }
};

//Authentication with Apple
const iosAuth = async (
  id: string,
  access_token: string,
  refresh_token: string,
  fullName: {
    givenName: string | null;
    familyName: string | null;
  },
  isExist: boolean
) => {
  await AsyncStorage.setItem("user_token", id);
  await AsyncStorage.setItem("access_token", access_token || "");
  await AsyncStorage.setItem("refresh_token", refresh_token || "");
  await AsyncStorage.setItem("profile_percentage", "0");

  if (fullName?.givenName) {
    await AsyncStorage.setItem("apple_first_name", fullName.givenName || "");
    await AsyncStorage.setItem("apple_last_name", fullName.familyName || "");
  }

  // Check if user already exists by checking metadata or created_at timestamp
  if (!isExist) {
    // New user
    //navigationFunction(ScreenNames.SummaryScreen);
    return { screen: ScreenNames.SummaryScreen, error: null };
  } else {
    // Existing user
    //navigationFunction(ScreenNames.SuggestionsScreen);
    return { screen: ScreenNames.SuggestionsScreen, error: null };
  }
};

export const signInWithApple = async (isSignUp: boolean) =>
  // navigationFunction: (
  //   screen: ScreenNames.SummaryScreen | ScreenNames.SuggestionsScreen
  // ) => void
  {
    if (Platform.OS !== "ios") return;

    try {
      const rawNonce = uuidv4();
      const appleAuthRequestResponse = await appleAuth.performRequest({
        requestedOperation: appleAuth.Operation.LOGIN,
        requestedScopes: [appleAuth.Scope.EMAIL, appleAuth.Scope.FULL_NAME],
        nonce: rawNonce,
      });

      const credentialState = await appleAuth.getCredentialStateForUser(
        appleAuthRequestResponse.user
      );

      const { identityToken, email, fullName } = appleAuthRequestResponse;

      if (identityToken && credentialState === appleAuth.State.AUTHORIZED) {
        const { data, error } = await supabase.auth.signInWithIdToken({
          provider: "apple",
          token: identityToken!,
          nonce: rawNonce!,
        });

        if (error) {
          console.error("Error signing in with Apple:", error.message);
          return {
            screen: null,
            error: { message: error?.message },
          };
        } else {
          const { data: profileData, error: profileError } = await supabase
            .from("profiles")
            .select("id")
            .eq("email", data?.user?.email?.trim()?.toLowerCase());

          const providers =
            (await getAuthProviderByUser(profileData![0]?.id)) || null;
          const provider = providers
            ? providers?.includes("apple")
              ? true
              : false
            : false;

          if (
            profileData &&
            profileData.length > 0 &&
            profileData[0]?.id &&
            provider
          ) {
            if (isSignUp) {
              return {
                screen: null,
                error: { message: "User already registered" },
              };
            } else {
              const res = await iosAuth(
                data?.user?.id,
                data?.session?.access_token!,
                data?.session?.refresh_token!,
                {
                  givenName: fullName?.givenName || null,
                  familyName: fullName?.familyName || null,
                },
                true
              );
              return res;
            }
          } else {
            const res = await iosAuth(
              data?.user?.id,
              data?.session?.access_token!,
              data?.session?.refresh_token!,
              {
                givenName: fullName?.givenName || null,
                familyName: fullName?.familyName || null,
              },
              false
            );
            return res;
          }
        }
      }
    } catch (e: any) {
      if (e.code === appleAuth.Error.CANCELED) {
        console.log("User canceled Apple Sign-In");
      } else {
        console.error("Apple Sign-In Error:", e.message);
      }
    }
  };

//Authentication with Facebook
const fbAuth = async (fbToken: { accessToken: string }, isExist: boolean) => {
  const { data, error } = await supabase.auth.signInWithIdToken({
    provider: "facebook",
    token: fbToken?.accessToken,
  });

  if (error) {
    console.error("Supabase Facebook auth error:", error.message);
    return;
  }

  if (data && data.user) {
    // Store user session data
    await AsyncStorage.setItem("user_token", data.user.id);
    await AsyncStorage.setItem(
      "access_token",
      data.session?.access_token || ""
    );
    await AsyncStorage.setItem(
      "refresh_token",
      data.session?.refresh_token || ""
    );
    await AsyncStorage.setItem("profile_percentage", "0");

    // Get Facebook profile info
    const response = await fetch(
      `https://graph.facebook.com/me?fields=first_name,last_name&access_token=${fbToken?.accessToken}`
    );
    const fbUserInfo = await response.json();

    // Store Facebook user info
    if (fbUserInfo) {
      await AsyncStorage.setItem(
        "facebook_first_name",
        fbUserInfo.first_name || ""
      );
      await AsyncStorage.setItem(
        "facebook_last_name",
        fbUserInfo.last_name || ""
      );
    }

    // Check if user already exists by checking metadata or created_at timestamp
    if (!isExist) {
      // New user
      // navigationFunction(ScreenNames.SummaryScreen);
      return { screen: ScreenNames.SummaryScreen, error: null };
    } else {
      // Existing user
      //navigationFunction(ScreenNames.SuggestionsScreen);
      return { screen: ScreenNames.SuggestionsScreen, error: null };
    }
  }
};
export const signInWithFacebook = async (isSignUp: boolean) =>
  // navigationFunction: (
  //   screen: ScreenNames.SummaryScreen | ScreenNames.SuggestionsScreen
  // ) => void
  {
    try {
      // Request permissions from Facebook
      const result = await LoginManager.logInWithPermissions([
        "public_profile",
        "email",
      ]);

      if (result.isCancelled) {
        console.log("User cancelled the login process");
        return;
      }

      // Get Facebook access token
      const fbToken = await AccessToken.getCurrentAccessToken();
      if (!fbToken) {
        throw new Error("Failed to get Facebook access token");
      }

      // Get user email
      const response = await fetch(
        `https://graph.facebook.com/me?fields=email&access_token=${fbToken?.accessToken}`
      );

      const { email } = await response.json();

      const { data: profileData, error: profileError } = await supabase
        .from("profiles")
        .select("id")
        .eq("email", email?.trim()?.toLowerCase());

      let provider = (await getAuthProviderByUser(profileData![0]?.id)) || "";

      if (
        profileData &&
        profileData.length > 0 &&
        profileData[0]?.id &&
        provider === "apple"
      ) {
        if (isSignUp) {
          return {
            screen: null,
            error: { message: "User already registered" },
          };
        } else {
          const res = await fbAuth(fbToken, true);
          return res;
        }
      } else {
        const res = await fbAuth(fbToken, true);
        return res;
      }
    } catch (error: any) {
      console.error("Facebook login failed:", error.message);
      // You might want to show an error message to the user here
    }
  };

//Logout
export const signOutUser = async () => {
  const { error } = await supabase.auth.signOut();

  if (!error) {
    await AsyncStorage.removeItem("user_token");
    await AsyncStorage.removeItem("access_token");
    await AsyncStorage.removeItem("refresh_token");

    return true;
  }
};
export const useAuthRefresh = async () => {
  const {
    data: { session },
    error,
  } = await supabase.auth.getSession();

  if (error) {
    throw error;
  }

  if (!session) {
    throw new Error("No session found");
  }

  const { data, error: refreshError } = await supabase.auth.refreshSession({
    refresh_token: session.refresh_token,
  });

  if (refreshError) {
    throw refreshError;
  }

  AsyncStorage.setItem("access_token", data.session?.access_token || "");
  AsyncStorage.setItem("refresh_token", data.session?.refresh_token || "");
};

const returnIdentity = (
  email: string | undefined,
  new_email: string | undefined,
  phone: string | undefined,
  new_phone: string | undefined,
  provider: string
) => {
  return {
    email: email ? email : new_email,
    phone: phone ? phone : new_phone,
    provider: provider,
  };
};

const getPrimaryProvider = async (): Promise<{
  provider: string | null;
  value: string | null;
}> => {
  try {
    const {
      data: { user },
      error,
    } = await supabase.auth.getUser();

    if (error || !user) {
      console.error("Error fetching user:", error);
      return { provider: null, value: null };
    }

    let provider: string | null = null;

    // Strategy 1: Use identities array (most reliable)
    const identities = user.identities || [];

    if (identities.length > 0) {
      // Sort identities by created_at if available
      identities.sort((a, b) => {
        const dateA = a.created_at ? new Date(a.created_at).getTime() : 0;
        const dateB = b.created_at ? new Date(b.created_at).getTime() : 0;
        return dateA - dateB;
      });

      // The first identity is the primary/original one
      provider = identities[0].provider;
    }

    // Strategy 2: Check app_metadata.providers as fallback
    if (!provider) {
      const providers = user.app_metadata?.providers;
      if (providers && Array.isArray(providers) && providers.length > 0) {
        provider = providers[0];
      }
    }

    // Strategy 3: Check for OAuth specific metadata
    if (!provider && user.app_metadata?.provider) {
      provider = user.app_metadata.provider;
    }

    // Strategy 4: Check for specific OAuth providers in identities
    if (!provider) {
      for (const authProvider of ["google", "apple", "facebook"]) {
        if (
          user.identities?.some(
            (identity) => identity.provider === authProvider
          )
        ) {
          provider = authProvider;
          break;
        }
      }
    }

    // Strategy 5: Make an educated guess based on available user fields
    if (!provider) {
      if (user.email && !user.phone) {
        if (user.email.endsWith("@gmail.com")) {
          provider = "google";
        } else {
          provider = "email";
        }
      } else if (user.phone && !user.email) {
        provider = "phone";
      }
    }

    // Determine the value based on the provider
    let value: string | null = null;

    if (
      provider === "email" ||
      provider === "google" ||
      provider === "apple" ||
      provider === "facebook"
    ) {
      value = user.email!;
    } else if (provider === "phone") {
      value = user.phone!;
    }

    return { provider, value };
  } catch (error) {
    console.error("Error getting primary provider:", error);
    return { provider: null, value: null };
  }
};

//Find Auth Method
export const checkAuthMethod = async () => {
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error) {
    console.error("Error fetching user:", error);
    return;
  }

  if (user) {
    const identities = user.identities || [];
    // Check if it's an email-based login
    const emailIdentity = identities.find(
      (identity) => identity.provider === "email"
    );
    if (emailIdentity) {
      return returnIdentity(
        user?.email,
        user?.new_email,
        user?.phone,
        user?.new_phone,
        "email"
      );
    }

    // Check if it's a phone-based login
    const phoneIdentity = identities.find(
      (identity) => identity.provider === "phone"
    );
    if (phoneIdentity) {
      return returnIdentity(
        user?.email,
        user?.new_email,
        user?.phone,
        user?.new_phone,
        "phone"
      );
    }

    //check if it's a google-based login
    const googleIdentity = identities.find(
      (identity) => identity.provider === "google"
    );
    if (googleIdentity) {
      return returnIdentity(
        user?.email,
        user?.new_email,
        user?.phone,
        user?.new_phone,
        "google"
      );
    }

    //check if it's a facebook-based login
    const facebookIdentity = identities.find(
      (identity) => identity.provider === "facebook"
    );
    if (facebookIdentity) {
      return returnIdentity(
        user?.email,
        user?.new_email,
        user?.phone,
        user?.new_phone,
        "facebook"
      );
    }

    //check if it's an apple-based login
    const appleIdentity = identities.find(
      (identity) => identity.provider === "apple"
    );
    if (appleIdentity) {
      return returnIdentity(
        user?.email,
        user?.new_email,
        user?.phone,
        user?.new_phone,
        "apple"
      );
    }
  }
};

//Delete Account
export const deleteAccount = async () => {
  const getUserId = await AsyncStorage.getItem("user_token");
  if (!getUserId) {
    throw new Error("User ID is null");
  }
  const { data, error } = await supabase.auth.admin.deleteUser(getUserId, true);
  if (error) {
    throw new Error(`Failed to soft delete user in Supabase: ${error.message}`);
  }

  return {
    success: true,
    message: "User soft deleted successfully",
  };
};
