import { Image, Keyboard, Pressable, Text, View } from "react-native";
import React, { FC, useRef, useState } from "react";
import {
  ScreenNames,
  VerificationScreenProps,
} from "../../../../../navigationTypes";
import { useNavigation, useRoute } from "@react-navigation/native";

import DButton from "../../../../ui/atoms/DButton";
import PhoneInput from "react-native-phone-number-input";
import { sendOTPForPhoneVerification } from "../../../../../services/supabase/SupabaseAuth";
import styles from "./styles";

const SelectNumberScreen: FC = () => {
  const navigation =
    useNavigation<
      VerificationScreenProps<ScreenNames.SelectNumberScreen>["navigation"]
    >();

  const route =
    useRoute<
      VerificationScreenProps<ScreenNames.SelectNumberScreen>["route"]
    >();

  const [value, setValue] = useState(route?.params?.enteredEmail || "");
  const [formattedValue, setFormattedValue] = useState(
    route?.params?.enteredEmail || ""
  );
  const phoneInput = useRef<PhoneInput>(null);

  const phonePattern = /^\+\d{1,2}(\d{7,14})$/;

  const getNumberWithoutLeadingZero = (number: string) => {
    if (number.length === 9) {
      Keyboard.dismiss();
    }
    const formattedNumber = number.replace(/^0+/, "");
    setValue(formattedNumber);
  };

  const getPhoneNumberWithoutCountryCode = (phoneNumber: string) => {
    const match = phoneNumber.match(phonePattern);
    if (match) {
      return match[1];
    }
  };

  const onPressNext = () => {
    if (formattedValue) {
      sendOTPForPhoneVerification(formattedValue);
      navigateToVerifyPhoneScreen();
    }
  };

  const navigateToVerifyPhoneScreen = () => {
    navigation.navigate(ScreenNames.VerifyPhoneScreen, {
      selectedNumber: formattedValue,
    });
  };

  const {
    container,
    gradientView,
    innerGradientView,
    topGradientView,
    heading,
    supportText,
    textInputView,
    numberContainer,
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
            Verify your phone to help us fight fake profiles and build trust.
          </Text>
        </View>
        <Pressable
          style={{
            flex: 7,
          }}
          onPress={Keyboard.dismiss}
        >
          <View>
            <PhoneInput
              ref={phoneInput}
              defaultValue={getPhoneNumberWithoutCountryCode(value)}
              defaultCode="LK"
              disabled={route?.params?.disabled}
              layout="second"
              onChangeText={(text) => {
                getNumberWithoutLeadingZero(text);
              }}
              onChangeFormattedText={(text) => {
                setFormattedValue(text);
              }}
              withDarkTheme
              withShadow
              autoFocus
              placeholder="Phone Number"
              textInputStyle={textInputView}
              codeTextStyle={textInputView}
              containerStyle={{
                backgroundColor: "transparent",
                alignSelf: "center",
                width: "100%",
              }}
              textContainerStyle={numberContainer}
            />
            <Text style={supportText}>
              We'll send a 6-digit verification code to the number you provide
              here.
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

export default SelectNumberScreen;
