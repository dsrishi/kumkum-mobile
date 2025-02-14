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
    email: email,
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
      if (isSignUp) {
        const { data: profileData, error: profileError } = await supabase
          .from("profiles")
          .select("id")
          .eq("email", userInfo?.user?.email?.trim()?.toLowerCase());

        if (profileError) {
          return { screen: null, error: profileError };
        } else {
          if (profileData && profileData.length > 0 && profileData[0]?.id) {
            return {
              screen: null,
              error: { message: "User already registered" },
            };
          } else {
            const { data, error } = await supabase.auth.signInWithIdToken({
              provider: "google",
              token: userInfo.idToken,
            });

            if (error) {
              console.error("Error signing in with Google:", error.message);
              return { user: null, error: error };
            } else {
              await AsyncStorage.setItem("user_token", data.user.id as string);
              await AsyncStorage.setItem(
                "access_token",
                data.session.access_token || ""
              );
              await AsyncStorage.setItem(
                "google_first_name",
                userInfo.user.givenName as string
              );
              await AsyncStorage.setItem(
                "google_last_name",
                userInfo.user.familyName as string
              );
              await AsyncStorage.setItem(
                "refresh_token",
                data.session.refresh_token
              );
              await AsyncStorage.setItem("profile_percentage", "0" as string);

              const created_at = dayjs(data.user.created_at).format(
                "YYYY-MM-DD HH:mm:ss"
              );
              const last_sign_in_at = dayjs(data.user.last_sign_in_at).format(
                "YYYY-MM-DD HH:mm:ss"
              );
              // Check if user already exists by checking metadata or created_at timestamp
              if (created_at === last_sign_in_at) {
                // New user
                //navigationFunction(ScreenNames.SummaryScreen);
                return { screen: ScreenNames.SummaryScreen, error: null };
              } else {
                // Existing user
                //navigationFunction(ScreenNames.SuggestionsScreen);
                return { screen: ScreenNames.SuggestionsScreen, error: null };
              }
            }
          }
        }
      } else {
        const { data, error } = await supabase.auth.signInWithIdToken({
          provider: "google",
          token: userInfo.idToken,
        });

        if (error) {
          console.error("Error signing in with Google:", error.message);
          return { user: null, error: error };
        } else {
          await AsyncStorage.setItem("user_token", data.user.id as string);
          await AsyncStorage.setItem(
            "access_token",
            data.session.access_token || ""
          );
          await AsyncStorage.setItem(
            "google_first_name",
            userInfo.user.givenName as string
          );
          await AsyncStorage.setItem(
            "google_last_name",
            userInfo.user.familyName as string
          );
          await AsyncStorage.setItem(
            "refresh_token",
            data.session.refresh_token
          );
          await AsyncStorage.setItem("profile_percentage", "0" as string);

          const created_at = dayjs(data.user.created_at).format(
            "YYYY-MM-DD HH:mm:ss"
          );
          const last_sign_in_at = dayjs(data.user.last_sign_in_at).format(
            "YYYY-MM-DD HH:mm:ss"
          );
          // Check if user already exists by checking metadata or created_at timestamp
          if (created_at === last_sign_in_at) {
            // New user
            //navigationFunction(ScreenNames.SummaryScreen);
            return { screen: ScreenNames.SummaryScreen, error: null };
          } else {
            // Existing user
            //navigationFunction(ScreenNames.SuggestionsScreen);
            return { screen: ScreenNames.SuggestionsScreen, error: null };
          }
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

      if (isSignUp) {
        const { data: profileData, error: profileError } = await supabase
          .from("profiles")
          .select("id")
          .eq("email", email?.trim()?.toLowerCase());

        if (profileError) {
          return { screen: null, error: profileError };
        } else {
          if (profileData && profileData?.length > 0 && profileData[0]?.id) {
            return {
              screen: null,
              error: { message: "User already registered" },
            };
          } else {
            if (
              identityToken &&
              credentialState === appleAuth.State.AUTHORIZED
            ) {
              const { data, error } = await supabase.auth.signInWithIdToken({
                provider: "apple",
                token: identityToken,
                nonce: rawNonce,
              });

              if (error) {
                console.error("Error signing in with Apple:", error.message);
                return;
              }

              if (data && data.user) {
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

                if (fullName) {
                  await AsyncStorage.setItem(
                    "apple_first_name",
                    fullName.givenName || ""
                  );
                  await AsyncStorage.setItem(
                    "apple_last_name",
                    fullName.familyName || ""
                  );
                }

                const created_at = dayjs(data.user.created_at).format(
                  "YYYY-MM-DD HH:mm:ss"
                );
                const last_sign_in_at = dayjs(data.user.last_sign_in_at).format(
                  "YYYY-MM-DD HH:mm:ss"
                );
                // Check if user already exists by checking metadata or created_at timestamp
                if (created_at === last_sign_in_at) {
                  // New user
                  //navigationFunction(ScreenNames.SummaryScreen);
                  return { screen: ScreenNames.SummaryScreen, error: null };
                } else {
                  // Existing user
                  //navigationFunction(ScreenNames.SuggestionsScreen);
                  return { screen: ScreenNames.SuggestionsScreen, error: null };
                }
              }
            }
          }
        }
      } else {
        if (identityToken && credentialState === appleAuth.State.AUTHORIZED) {
          const { data, error } = await supabase.auth.signInWithIdToken({
            provider: "apple",
            token: identityToken,
            nonce: rawNonce,
          });

          if (error) {
            console.error("Error signing in with Apple:", error.message);
            return;
          }

          if (data && data.user) {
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

            if (fullName) {
              await AsyncStorage.setItem(
                "apple_first_name",
                fullName.givenName || ""
              );
              await AsyncStorage.setItem(
                "apple_last_name",
                fullName.familyName || ""
              );
            }

            const created_at = dayjs(data.user.created_at).format(
              "YYYY-MM-DD HH:mm:ss"
            );
            const last_sign_in_at = dayjs(data.user.last_sign_in_at).format(
              "YYYY-MM-DD HH:mm:ss"
            );
            // Check if user already exists by checking metadata or created_at timestamp
            if (created_at === last_sign_in_at) {
              // New user
              //navigationFunction(ScreenNames.SummaryScreen);
              return { screen: ScreenNames.SummaryScreen, error: null };
            } else {
              // Existing user
              //navigationFunction(ScreenNames.SuggestionsScreen);
              return { screen: ScreenNames.SuggestionsScreen, error: null };
            }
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
        `https://graph.facebook.com/me?fields=email&access_token=${fbToken.accessToken}`
      );

      const { email } = await response.json();

      if (isSignUp) {
        const { data: profileData, error: profileError } = await supabase
          .from("profiles")
          .select("id")
          .eq("email", email?.trim()?.toLowerCase());

        if (profileError) {
          return { screen: null, error: profileError };
        } else {
          if (profileData && profileData.length > 0 && profileData[0]?.id) {
            return {
              screen: null,
              error: { message: "User already registered" },
            };
          } else {
            // Sign in to Supabase with Facebook token
            const { data, error } = await supabase.auth.signInWithIdToken({
              provider: "facebook",
              token: fbToken.accessToken,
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
                `https://graph.facebook.com/me?fields=first_name,last_name&access_token=${fbToken.accessToken}`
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

              const created_at = dayjs(data.user.created_at).format(
                "YYYY-MM-DD HH:mm:ss"
              );
              const last_sign_in_at = dayjs(data.user.last_sign_in_at).format(
                "YYYY-MM-DD HH:mm:ss"
              );
              // Check if user already exists by checking metadata or created_at timestamp
              if (created_at === last_sign_in_at) {
                // New user
                // navigationFunction(ScreenNames.SummaryScreen);
                return { screen: ScreenNames.SummaryScreen, error: null };
              } else {
                // Existing user
                //navigationFunction(ScreenNames.SuggestionsScreen);
                return { screen: ScreenNames.SuggestionsScreen, error: null };
              }
            }
          }
        }
      } else {
        const { data, error } = await supabase.auth.signInWithIdToken({
          provider: "facebook",
          token: fbToken.accessToken,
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
            `https://graph.facebook.com/me?fields=first_name,last_name&access_token=${fbToken.accessToken}`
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

          const created_at = dayjs(data.user.created_at).format(
            "YYYY-MM-DD HH:mm:ss"
          );
          const last_sign_in_at = dayjs(data.user.last_sign_in_at).format(
            "YYYY-MM-DD HH:mm:ss"
          );
          // Check if user already exists by checking metadata or created_at timestamp
          if (created_at === last_sign_in_at) {
            // New user
            // navigationFunction(ScreenNames.SummaryScreen);
            return { screen: ScreenNames.SummaryScreen, error: null };
          } else {
            // Existing user
            //navigationFunction(ScreenNames.SuggestionsScreen);
            return { screen: ScreenNames.SuggestionsScreen, error: null };
          }
        }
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
  console.log("data", data);
  if (error) {
    throw new Error(`Failed to soft delete user in Supabase: ${error.message}`);
  }

  return {
    success: true,
    message: "User soft deleted successfully",
  };
};
