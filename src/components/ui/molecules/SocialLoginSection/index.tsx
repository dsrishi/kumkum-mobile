import { Image, Platform, Text, TouchableOpacity, View } from "react-native";
import React, { FC } from "react";
import {
  signInWithApple,
  signInWithFacebook,
  signInWithGoogle,
} from "../../../../services/supabase/SupabaseAuth";

import styles from "./styles";

interface Props {
  navigationFunction: () => void;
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
          disabled={true}
        >
          <Image
            style={iconWrapper}
            resizeMode="contain"
            source={require("../../../../assets/google_icon.png")}
          />
          <Text style={iconText}>Continue with Google</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={buttonOuterView}
          onPress={() => {
            signInWithFacebook(navigationFunction);
          }}
          disabled={true}
        >
          <Image
            style={iconWrapper}
            resizeMode="contain"
            source={require("../../../../assets/facebook_icon.png")}
          />
          <Text style={iconText}>Continue with Facebook</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={buttonOuterView}
          onPress={() => {
            signInWithApple(navigationFunction);
          }}
          disabled={Platform.OS === "android"}
        >
          <Image
            style={iconWrapper}
            resizeMode="contain"
            source={require("../../../../assets/apple_icon.png")}
          />
          <Text style={iconText}>Continue with Apple</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default SocialLoginSection;
