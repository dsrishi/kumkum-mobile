import {
  AuthStackScreenProps,
  ScreenNames,
} from "../../../../../navigationTypes";
import {
  CodeField,
  Cursor,
  useBlurOnFulfill,
  useClearByFocusCell,
} from "react-native-confirmation-code-field";
import { Image, Text, View } from "react-native";
import React, { FC, useEffect, useState } from "react";
import { useNavigation, useRoute } from "@react-navigation/native";

import DButton from "../../../../ui/atoms/DButton";
import styles from "./styles";
import {
  phoneVerifyCodeForPasswordRecover,
  verifyCodeForPasswordRecover,
} from "../../../../../services/supabase/SupabaseAuth";
import { handlePhoneNumberforSignUp } from "../../../../../helpers/Utils/Utils";

const EnterOtpScreen: FC = () => {
  const navigation =
    useNavigation<
      AuthStackScreenProps<ScreenNames.EnterOtpScreen>["navigation"]
    >();

  const route =
    useRoute<AuthStackScreenProps<ScreenNames.EnterOtpScreen>["route"]>();
  const CELL_COUNT = 6;

  const [secondsLeft, setSecondsLeft] = useState(60);
  const [value, setValue] = useState("");
  const ref = useBlurOnFulfill({ value, cellCount: CELL_COUNT });
  const [props, getCellOnLayoutHandler] = useClearByFocusCell({
    value,
    setValue,
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setSecondsLeft((prevSeconds) => {
        if (prevSeconds <= 1) {
          clearInterval(interval);
          return 0;
        }
        return prevSeconds - 1;
      });
    }, 1000);

    // Cleanup the interval on component unmount
    return () => clearInterval(interval);
  }, []);

  const formatTime = (seconds: number) => {
    const secs = seconds % 60;
    return `${secs < 10 ? "0" : ""}${secs} Sec`;
  };

  const isEmail = (email: string) => {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailPattern.test(email);
  };

  const isPhoneNumber = (number: string) => {
    const phonePattern = /^(?:\+94|94|0)?7\d{8}$/; ///^\d{1,3}\d{7,14}$/
    return phonePattern.test(number);
  };

  const navigateToEmailScreen = () => {
    let _value: string | undefined = "";
    const email = route?.params?.requestedEmail;
    if (isEmail(email!)) {
      _value = email;
    } else if (isPhoneNumber(email!)) {
      const countryCode = "+94";
      const phoneNumber = handlePhoneNumberforSignUp(email!);
      _value = `${countryCode}${phoneNumber}`;
    } else {
      _value = undefined;
    }
    navigation.navigate(ScreenNames.RequestCodeScreen, {
      selectedEmail: email ? _value : "",
    });
  };

  const navigateToResetScreen = () => {
    navigation.navigate(ScreenNames.ResetPasswordScreen);
  };

  const onPressVerifyCode = () => {
    if (route.params?.requestedEmail && value.length === 6) {
      const _isEmail = isEmail(route.params?.requestedEmail);
      const apiCall = _isEmail
        ? verifyCodeForPasswordRecover(route.params?.requestedEmail, value)
        : phoneVerifyCodeForPasswordRecover(
            route.params?.requestedEmail,
            value
          );

      apiCall.then((response) => {
        if (response.error) {
          console.log("Error",response.error);
        } else {
          navigateToResetScreen();
        }
      });
    }
  };

  const {
    container,
    gradientView,
    innerGradientView,
    topGradientView,
    heading,
    subHeading,
    codeFieldRoot,
    cellRoot,
    cellText,
    focusCell,
    supportText,
    highlightedText,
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
        <View style={{ flex: 1 }}>
          <Text style={heading}>Forgot Password?</Text>
          <Text style={subHeading}>
            Enter the code we sent to {route.params?.requestedEmail}
          </Text>
        </View>
        <View
          style={{
            flex: 5,
          }}
        >
          <View>
            <CodeField
              ref={ref}
              {...props}
              value={value}
              onChangeText={setValue}
              cellCount={CELL_COUNT}
              rootStyle={codeFieldRoot}
              keyboardType="number-pad"
              textContentType="oneTimeCode"
              renderCell={({ index, symbol, isFocused }) => (
                <View
                  // Make sure that you pass onLayout={getCellOnLayoutHandler(index)} prop to root component of "Cell"
                  onLayout={getCellOnLayoutHandler(index)}
                  key={index}
                  style={[cellRoot, isFocused && focusCell]}
                >
                  <Text style={cellText}>
                    {symbol || (isFocused ? <Cursor /> : null)}
                  </Text>
                </View>
              )}
            />
          </View>
          <View style={{ flexDirection: "row" }}>
            <Text style={supportText}>Didn’t receive the code?</Text>
            {secondsLeft !== 0 ? (
              <Text style={supportText}>
                {" "}
                Resend code in {formatTime(secondsLeft)}
              </Text>
            ) : (
              <Text style={highlightedText}> Resend Code</Text>
            )}
          </View>
          {secondsLeft !== 0 ? null : (
            <View style={{ flexDirection: "row" }}>
              <Text style={supportText}>Need to try</Text>
              <Text style={highlightedText} onPress={navigateToEmailScreen}>
                {" "}
                another Email?
              </Text>
            </View>
          )}
        </View>
        <View
          style={{
            bottom: 0,
            position: "absolute",
            width: "100%",
            alignSelf: "center",
          }}
        >
          {secondsLeft === 0 || value.length === 6 ? (
            <View>
              <DButton title="Next" isPrimary onPress={onPressVerifyCode} />
            </View>
          ) : null}
        </View>
      </View>
    </View>
  );
};

export default EnterOtpScreen;
