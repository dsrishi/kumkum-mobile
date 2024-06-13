import { Image, Text, View } from "react-native";
import React, { FC, useState } from "react";
import {
  ScreenNames,
  VerificationScreenProps,
} from "../../../../../navigationTypes";

import { Colors } from "../../../../../../globalStyles";
import DButton from "../../../../ui/atoms/DButton";
import DTextInput from "../../../../ui/atoms/DTextInput";
import styles from "./styles";
import { useNavigation } from "@react-navigation/native";

const SelectEmailScreen: FC = () => {
  const navigation =
    useNavigation<
      VerificationScreenProps<ScreenNames.SelectEmailScreen>["navigation"]
    >();

  const [email, setEmail] = useState<string>("");

  const validateEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const navigateToVerifyEmailScreen = () => {
    navigation.navigate(ScreenNames.VerifyEmailScreen, {
      selectedEmail: email,
    });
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
        <View
          style={{
            flex: 7,
          }}
        >
          <View>
            <DTextInput
              placeholder="Email Address"
              placeholderTextColor={Colors.primary600}
              onChangeText={(text) => setEmail(text)}
            />
            <Text style={supportText}>
              We'll send a 4-digit code to this email.
            </Text>
          </View>
        </View>
        <View
          style={{
            bottom: 0,
            position: "absolute",
            width: "100%",
            alignSelf: "center",
          }}
        >
          <View>
            <DButton
              title="Next"
              onPress={() => {
                validateEmail(email);
                navigateToVerifyEmailScreen();
              }}
              isPrimary
            />
            <Text style={skipText}>I'll do this later</Text>
          </View>
        </View>
      </View>
    </View>
  );
};

export default SelectEmailScreen;
