import { Image, Platform, Text, TouchableOpacity, View } from "react-native";
import React, { FC } from "react";
import {
  signInWithApple,
  signInWithFacebook,
  signInWithGoogle,
} from "../../../../services/supabase/SupabaseAuth";

import styles from "./styles";
import { ScreenNames } from "../../../../navigationTypes";

interface Props {
  navigationFunction: (
    screen: ScreenNames.SummaryScreen | ScreenNames.SuggestionsScreen
  ) => void;
}

const SocialLoginSection: FC<Props> = ({ navigationFunction }) => {
  const { buttonOuterView, iconWrapper, iconText } = styles();
  return (
    <View>
      <View>
        <TouchableOpacity
          style={buttonOuterView}
          onPress={() => {
            signInWithGoogle(navigationFunction);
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
            signInWithFacebook(navigationFunction);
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
              signInWithApple(navigationFunction);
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
