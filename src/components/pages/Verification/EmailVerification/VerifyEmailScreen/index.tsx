import {
  CodeField,
  Cursor,
  useBlurOnFulfill,
  useClearByFocusCell,
} from "react-native-confirmation-code-field";
import { Image, Text, TouchableOpacity, View } from "react-native";
import React, { FC, useEffect, useState } from "react";
import {
  ScreenNames,
  VerificationScreenProps,
} from "../../../../../navigationTypes";
import {
  sendOTPForEmailVerification,
  verifyOTPForEmailVerification,
} from "../../../../../services/supabase/SupabaseAuth";
import { useNavigation, useRoute } from "@react-navigation/native";

import AsyncStorage from "@react-native-async-storage/async-storage";
import { Colors } from "../../../../../../globalStyles";
import DButton from "../../../../ui/atoms/DButton";
import IconF from "react-native-vector-icons/Feather";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import SuccessModal from "../../../../ui/organisms/SuccessModal";
import styles from "./styles";

const VerifyEmailScreen: FC = () => {
  const navigation =
    useNavigation<
      VerificationScreenProps<ScreenNames.VerifyEmailScreen>["navigation"]
    >();

  const route =
    useRoute<VerificationScreenProps<ScreenNames.VerifyEmailScreen>["route"]>();
  const CELL_COUNT = 6;

  const [secondsLeft, setSecondsLeft] = useState(60);
  const [value, setValue] = useState("");
  const ref = useBlurOnFulfill({ value, cellCount: CELL_COUNT });
  const [props, getCellOnLayoutHandler] = useClearByFocusCell({
    value,
    setValue,
  });
  const [successModalVisible, setSuccessModalVisible] = useState(false);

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

  const onCloseSuccessModal = () => {
    setSuccessModalVisible(false);
  };

  const navigateToEmailScreen = () => {
    navigation.navigate(ScreenNames.SelectEmailScreen);
  };

  const navigateToSummaryScreen = () => {
    setSuccessModalVisible(false);
    navigation.navigate(ScreenNames.SummaryScreen);
  };

  const resendCode = () => {
    sendOTPForEmailVerification(route.params?.selectedEmail || "");
  };

  const onPressNext = () => {
    verifyOTPForEmailVerification(
      route?.params?.selectedEmail || "",
      value
    ).then((response) => {
      if (response.error) {
        console.log("Error verifying OTP", response.error);
      }
      if (response.data.session?.access_token) {
        AsyncStorage.setItem(
          "access_token",
          response.data.session?.access_token || ""
        );
        AsyncStorage.setItem(
          "refresh_token",
          response.data.session.refresh_token
        );
        AsyncStorage.setItem("profile_percentage", "0" as string);
        setSuccessModalVisible(true);
      }
    });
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
    navigationText,
    iconView,
    navigationWrapper,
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
        <KeyboardAwareScrollView>
          <View style={{ flex: 2 }}>
            <TouchableOpacity
              style={navigationWrapper}
              onPress={() => navigation.goBack()}
            >
              <IconF
                style={iconView}
                name={"chevron-left"}
                size={20}
                color={Colors.primary600}
              />
              <Text style={navigationText}>Back</Text>
            </TouchableOpacity>
            <Text style={heading}>
              Verify your email to easily recover your account when needed.
            </Text>
            <Text style={subHeading}>
              Enter the code we sent to {route.params?.selectedEmail}
            </Text>
          </View>
          <View
            style={{
              paddingTop: 20,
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
              <Text style={supportText}>Didn't receive the code?</Text>
              {secondsLeft !== 0 ? (
                <Text style={supportText}>
                  {" "}
                  Resend code in {formatTime(secondsLeft)}
                </Text>
              ) : (
                <TouchableOpacity onPress={resendCode}>
                  <Text style={highlightedText}>Resend Code</Text>
                </TouchableOpacity>
              )}
            </View>
            {secondsLeft !== 0 ? null : !route?.params?.disabled && (
              <View style={{ flexDirection: "row" }}>
                <Text style={supportText}>Need to try</Text>
                <Text style={highlightedText} onPress={navigateToEmailScreen}>
                  {" "}
                  another Email?
                </Text>
              </View>
            )}
          </View>
        </KeyboardAwareScrollView>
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
              <DButton title="Verify" isPrimary onPress={onPressNext} />
            </View>
          ) : null}
        </View>
      </View>
      <SuccessModal
        title="Email Address"
        subTitle="Verified Successfully"
        buttonText={"Continue"}
        isVisible={successModalVisible}
        onClose={onCloseSuccessModal}
        onPress={navigateToSummaryScreen}
      />
    </View>
  );
};

export default VerifyEmailScreen;
