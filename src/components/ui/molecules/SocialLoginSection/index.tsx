import { Image, Text, TouchableOpacity, View } from "react-native";
import React, { FC } from "react";
import {
  signInWithFacebook,
  signInWithGoogle,
} from "../../../../services/supabase/SupabaseAuth";

import styles from "./styles";

const SocialLoginSection: FC = () => {
  const { buttonOuterView, iconWrapper, iconText } = styles();
  return (
    <View>
      <View>
        <TouchableOpacity style={buttonOuterView}>
          <Image
            style={iconWrapper}
            resizeMode="contain"
            source={require("../../../../assets/google_icon.png")}
          />
          <Text style={iconText}>Continue with Google</Text>
        </TouchableOpacity>
        <TouchableOpacity style={buttonOuterView}>
          <Image
            style={iconWrapper}
            resizeMode="contain"
            source={require("../../../../assets/facebook_icon.png")}
          />
          <Text style={iconText}>Continue with Facebook</Text>
        </TouchableOpacity>
        <TouchableOpacity style={buttonOuterView}>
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
