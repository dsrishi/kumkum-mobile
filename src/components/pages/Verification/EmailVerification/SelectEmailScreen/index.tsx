import { Image, Keyboard, Pressable, Text, View } from "react-native";
import React, { FC, useState } from "react";
import {
  ScreenNames,
  VerificationScreenProps,
} from "../../../../../navigationTypes";
import { useNavigation, useRoute } from "@react-navigation/native";

import { Colors } from "../../../../../../globalStyles";
import DButton from "../../../../ui/atoms/DButton";
import DTextInput from "../../../../ui/atoms/DTextInput";
import { sendOTPForEmailVerification } from "../../../../../services/supabase/SupabaseAuth";
import styles from "./styles";

const SelectEmailScreen: FC = () => {
  const navigation =
    useNavigation<
      VerificationScreenProps<ScreenNames.SelectEmailScreen>["navigation"]
    >();

  const route =
    useRoute<VerificationScreenProps<ScreenNames.SelectEmailScreen>["route"]>();

  const [email, setEmail] = useState<string>(route?.params?.enteredEmail || "");
  const [isEmailFieldEmpty, setIsEmailFieldEmpty] = useState<boolean>(false);

  const validateEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const navigateToVerifyEmailScreen = () => {
    navigation.navigate(ScreenNames.VerifyEmailScreen, {
      selectedEmail: email,
      disabled: route?.params?.disabled,
    });
  };

  const onPressNext = () => {
    setIsEmailFieldEmpty(false);
    if (!email) {
      setIsEmailFieldEmpty(true);
      return;
    }
    if (validateEmail(email)) {
      if (email === route?.params?.enteredEmail) {
        sendOTPForEmailVerification(email);
        setIsEmailFieldEmpty(false);
        navigateToVerifyEmailScreen();
      } else {
        sendOTPForEmailVerification(email);
        setIsEmailFieldEmpty(false);
        navigateToVerifyEmailScreen();
      }
    }
  };

  const {
    container,
    gradientView,
    innerGradientView,
    topGradientView,
    heading,
    supportText,
    skipText,
  } = styles();
  return (
    <View style={container}>
      <View style={gradientView}>
        <Image
          style={innerGradientView}
          resizeMode="cover"
          source={require("../../../../../assets/splash_gradient.png")}
        />
      </View>
      <View style={topGradientView}>
        <View style={{ flex: 2 }}>
          <Text style={heading}>
            Verify your email to easily recover your account when needed.
          </Text>
        </View>
        <Pressable
          style={{
            flex: 7,
          }}
          onPress={Keyboard.dismiss}
        >
          <View>
            <DTextInput
              placeholder="Email Address"
              value={email}
              editable={route?.params?.disabled}
              placeholderTextColor={Colors.primary600}
              onChangeText={(text) => setEmail(text)}
              textContentType="emailAddress"
              isFieldEmpty={isEmailFieldEmpty}
            />
            <Text style={supportText}>
              We'll send a 6-digit code to this email.
            </Text>
          </View>
        </Pressable>
        <View
          style={{
            bottom: 0,
            position: "absolute",
            width: "100%",
            alignSelf: "center",
          }}
        >
          <View>
            <DButton title="Next" onPress={onPressNext} isPrimary />
          </View>
        </View>
      </View>
    </View>
  );
};

export default SelectEmailScreen;
