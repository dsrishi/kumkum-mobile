import {
  CodeField,
  Cursor,
  useBlurOnFulfill,
  useClearByFocusCell,
} from "react-native-confirmation-code-field";
import { Image, Text, View } from "react-native";
import React, { FC, useEffect, useState } from "react";
import { useNavigation, useRoute } from "@react-navigation/native";
import styles from "./styles";
import { AuthStackScreenProps, ScreenNames } from "../../../navigationTypes";
import DButton from "../../ui/atoms/DButton";
import {
  phoneVerifyCodeForPasswordRecover,
  sendPasswordResetEmail,
  sendPasswordResetPhone,
  signOutUser,
  updateUserEmail,
  updateUserPhone,
  verifyCodeForPasswordRecover,
  verifyOTPForEmailUpdate,
  verifyOTPForPhoneUpdate,
} from "../../../services/supabase/SupabaseAuth";
import { VerificationEnum } from "../../../types/EditProfile";
import { useGlobalContext } from "../../../context/globalStore";
import { useToast } from "react-native-toast-notifications";
import {
  updateEmail,
  updatePhoneNumber,
} from "../../../services/ProfileServices/ProfileService";
import { handlePhoneNumberforSignUp } from "../../../helpers/Utils/Utils";

const OTPVerificationScreen: FC = () => {
  const navigation =
    useNavigation<
      AuthStackScreenProps<ScreenNames.OTPVerificationScreen>["navigation"]
    >();

  const route =
    useRoute<
      AuthStackScreenProps<ScreenNames.OTPVerificationScreen>["route"]
    >();

  const {
    profileData,
    setProfileData,
    clear,
    authorization,
    setAuthorization,
  } = useGlobalContext();

  const toast = useToast();

  const {
    isEmail,
    value: _value,
    type,
  } = route.params as {
    isEmail: boolean;
    value: string;
    type: VerificationEnum;
  };
  const CELL_COUNT = 6;

  const [secondsLeft, setSecondsLeft] = useState(60);
  const [isLoading, setIsLoading] = useState(false);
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

  const signOut = async () => {
    const isSignedOut = await signOutUser();
    if (isSignedOut) {
      clear();
      navigation.navigate(ScreenNames.LogInScreen);
    } else {
      toast.show("Something went wrong!", {
        type: "danger",
      });
    }
  };

  const resendCode = async () => {
    const res = isEmail
      ? type === VerificationEnum.changeEmail ||
        type === VerificationEnum.verifiyEmail
        ? await updateUserEmail(_value)
        : await sendPasswordResetEmail(_value)
      : type === VerificationEnum.changePhone ||
          type === VerificationEnum.verifiyPhone
        ? await updateUserPhone(_value)
        : await sendPasswordResetPhone(_value);

    if (res?.error) {
      console.log("Error", res.error);
      toast.show(
        res?.error?.message ||
          "Failed to send verification code. Please try again later.",
        {
          type: "danger",
        }
      );
    }
  };

  const onPressVerifyCode = async () => {
    if (value && value.length === 6) {
      try {
        setIsLoading(true);
        const apiCall = isEmail
          ? type === VerificationEnum.changeEmail ||
            type === VerificationEnum.verifiyEmail
            ? verifyOTPForEmailUpdate(_value, value)
            : verifyCodeForPasswordRecover(_value, value)
          : type === VerificationEnum.changePhone ||
              type === VerificationEnum.verifiyPhone
            ? verifyOTPForPhoneUpdate(_value, value)
            : phoneVerifyCodeForPasswordRecover(_value, value);

        const response = await apiCall;

        if (response.error) {
          console.log("Error", response.error);
          toast.show(
            response.error.message ||
              "Verification code is invalid or has expired. Please try again.",
            {
              type: "danger",
            }
          );
        } else {
          if (isEmail) {
            if (type === VerificationEnum.changeEmail) {
              try {
                const { error } = await updateEmail(
                  _value?.toLowerCase()?.trim()
                );
                if (error) {
                  console.log("Error", error);
                  toast.show(
                    error.message ||
                      "Failed to update email. Please try again later.",
                    {
                      type: "danger",
                    }
                  );
                  return;
                } else {
                  await signOut();
                }
              } catch (emailUpdateError) {
                console.log("Error updating email", emailUpdateError);
                toast.show("Failed to update email. Please try again later.", {
                  type: "danger",
                });
              }
            }

            if (type === VerificationEnum.verifiyEmail) {
              try {
                const { error } = await updateEmail(
                  _value?.toLowerCase()?.trim()
                );
                if (error) {
                  console.log("Error", error);
                  toast.show(
                    error.message ||
                      "Failed to update email. Please try again later.",
                    {
                      type: "danger",
                    }
                  );
                  return;
                } else {
                  setProfileData({
                    ...profileData!,
                    email: _value,
                  });
                  setAuthorization({
                    ...authorization!,
                    email: _value,
                    isEmailVerified: true,
                    providers: [...authorization?.providers!, "email"],
                  });
                  navigation.navigate(ScreenNames.HomeScreen);
                }
              } catch (emailUpdateError) {
                console.log("Error updating email", emailUpdateError);
                toast.show("Failed to update email. Please try again later.", {
                  type: "danger",
                });
              }
            }

            if (type === VerificationEnum.forgotEmail) {
              navigation.navigate(ScreenNames.LogInScreen);
            }
          } else {
            if (type === VerificationEnum.changePhone) {
              await signOut();
            }

            if (type === VerificationEnum.verifiyPhone) {
              const phone = handlePhoneNumberforSignUp(_value);
              const { error } = await updatePhoneNumber(
                phone,
                "+94"
              );
              if (error) {
                console.log("Error", error);
                toast.show(
                  error.message ||
                    "Failed to update phone number. Please try again later.",
                  {
                    type: "danger",
                  }
                );
                return;
              } else {
                setProfileData({
                  ...profileData!,
                  countryCode: "+94",
                  phoneNumber: phone,
                });
                setAuthorization({
                  ...authorization!,
                  phone: _value,
                  isPhoneVerified: true,
                  providers: [...authorization?.providers!, "phone"],
                });
                navigation.navigate(ScreenNames.HomeScreen);
              }
            }

            if (type === VerificationEnum.forgotPhone) {
              navigation.navigate(ScreenNames.LogInScreen);
            }
          }
        }
      } catch (error) {
        console.log("Unexpected error", error);
        toast.show("An unexpected error occurred. Please try again.", {
          type: "danger",
        });
      } finally {
        setIsLoading(false);
      }
    }
  };

  const startTimer = () => {
    let seconds = 60;
    const interval = setInterval(async () => {
      seconds -= 1;
      setSecondsLeft(seconds);
      if (seconds === 0) {
        clearInterval(interval);
        await resendCode();
      }
    }, 1000);
  };

  const title =
    type === VerificationEnum.verifiyEmail
      ? "Verify your email address"
      : type === VerificationEnum.verifiyPhone
        ? "Verify your phone number"
        : type === VerificationEnum.changeEmail
          ? "Change your email address"
          : type === VerificationEnum.changePhone
            ? "Change your phone number"
            : type === VerificationEnum.forgotEmail
              ? "Recover your email address"
              : type === VerificationEnum.forgotPhone
                ? "Recover your phone number"
                : "";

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
          source={require("../../../assets/splash_gradient.png")}
        />
      </View>
      <View style={topGradientView}>
        <View style={{ flex: 1 }}>
          <Text style={heading}>{title}</Text>
          <Text style={subHeading}>Enter the code we sent to {_value}</Text>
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
              <Text style={highlightedText} onPress={startTimer}>
                {" "}
                Resend Code
              </Text>
            )}
          </View>
          <View>
            <Text
              style={highlightedText}
              onPress={() =>
                type === VerificationEnum.forgotEmail ||
                type === VerificationEnum.forgotPhone
                  ? navigation.navigate(ScreenNames.LogInScreen)
                  : navigation.goBack()
              }
            >
              {type === VerificationEnum.verifiyEmail ||
              type === VerificationEnum.verifiyPhone
                ? "Verify Later"
                : type === VerificationEnum.changeEmail ||
                    type === VerificationEnum.changePhone
                  ? "Change Later"
                  : "Back to Login"}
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
          {secondsLeft === 0 || value.length === 6 ? (
            <View>
              <DButton
                title="Verify"
                isPrimary
                onPress={onPressVerifyCode}
                isLoading={isLoading}
              />
            </View>
          ) : null}
        </View>
      </View>
    </View>
  );
};

export default OTPVerificationScreen;
