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
import { verifyCodeForPasswordRecover } from "../../../../../services/supabase/SupabaseAuth";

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

  const navigateToEmailScreen = () => {
    navigation.navigate(ScreenNames.RequestCodeScreen, {
      selectedEmail: route.params?.requestedEmail,
    });
  };

  const navigateToResetScreen = () => {
    navigation.navigate(ScreenNames.ResetPasswordScreen);
  };

  const onPressVerifyCode = () => {
    if (route.params?.requestedEmail && value.length === 6) {
      verifyCodeForPasswordRecover(route.params?.requestedEmail, value).then(
        (response) => {
          if (response.error) {
            console.log(response.error);
          } else {
            navigateToResetScreen();
          }
        }
      );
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
