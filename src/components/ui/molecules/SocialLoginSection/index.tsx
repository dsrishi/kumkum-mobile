import { Image, Platform, Text, TouchableOpacity, View } from "react-native";
import React, { FC } from "react";
import {
  signInWithApple,
  signInWithFacebook,
  signInWithGoogle,
} from "../../../../services/supabase/SupabaseAuth";

import styles from "./styles";
import { ScreenNames } from "../../../../navigationTypes";
import { useToast } from "react-native-toast-notifications";
import { useGlobalContext } from "../../../../context/globalStore";

interface Props {
  isSignUp: boolean;
  navigationFunction: (
    screen: ScreenNames.SummaryScreen | ScreenNames.HomeScreen
  ) => void;
}

export enum SocialAuthTypes {
  Google = "google",
  Facebook = "facebook",
  Apple = "apple",
}

const SocialLoginSection: FC<Props> = ({ isSignUp, navigationFunction }) => {
  const { buttonOuterView, iconWrapper, iconText } = styles();
  const toast = useToast();
  const { handleFetchUserData } = useGlobalContext();

  const handleGoogle = async (
    type: SocialAuthTypes
    // navigationFunction: (
    //   screen: ScreenNames.SummaryScreen | ScreenNames.SuggestionsScreen
    // ) => void
  ) => {
    try {
      const res =
        type === SocialAuthTypes.Google
          ? await signInWithGoogle(isSignUp) : await signInWithApple(isSignUp)

      if (
        isSignUp &&
        res &&
        res?.error?.message === "User already registered"
      ) {
        toast.show("User already have an account, try logging in", {
          type: "danger",
        });
        return;
      }

      if (
        !isSignUp &&
        res &&
        res?.error?.message === "Account not found. Please sign up to create an account."
      ) {
        toast.show("Account not found. Please sign up to create an account.", {
          type: "danger",
        });
        return;
      }

      if (
        res?.screen === ScreenNames.SummaryScreen ||
        res?.screen === ScreenNames.HomeScreen
      ) {
        await handleFetchUserData();
        navigationFunction(res.screen);
      }
    } catch (error) {
      if (isSignUp && error instanceof Error) {
        const _error = error?.message === "User already registered";
        if (_error) {
          toast.show("User already registered", {
            type: "danger",
          });
          return;
        }
      }
    }
  };
  return (
    <View>
      <View>
        <TouchableOpacity
          style={buttonOuterView}
          onPress={() => {
            handleGoogle(SocialAuthTypes.Google);
          }}
        >
          <Image
            style={iconWrapper}
            resizeMode="contain"
            source={require("../../../../assets/google_icon.png")}
          />
          <Text style={iconText}>Continue with Google</Text>
        </TouchableOpacity>
        {/* <TouchableOpacity
          style={buttonOuterView}
          onPress={() => {
          handleGoogle(SocialAuthTypes.Facebook);
          }}
          disabled={false}
        >
          <Image
            style={iconWrapper}
            resizeMode="contain"
            source={require("../../../../assets/facebook_icon.png")}
          />
          <Text style={iconText}>Continue with Facebook</Text>
        </TouchableOpacity> */}
        {Platform.OS === "ios" && (
          <TouchableOpacity
            style={buttonOuterView}
            onPress={() => {
              handleGoogle(SocialAuthTypes.Apple);
            }}
          >
            <Image
              style={iconWrapper}
              resizeMode="contain"
              source={require("../../../../assets/apple_icon.png")}
            />
            <Text style={iconText}>Continue with Apple</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

export default SocialLoginSection;
