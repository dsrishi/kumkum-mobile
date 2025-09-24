import {
  Alert,
  BackHandler,
  Dimensions,
  Image,
  ImageBackground,
  Linking,
  Platform,
  ScrollView,
  Text,
  View,
} from "react-native";
import { AuthStackScreenProps, ScreenNames } from "../../../../navigationTypes";
import React, { FC, useEffect, useState } from "react";
import {
  sendOTPForPhoneVerification, 
  signUpWithEmail,
  signUpWithPhone,
} from "../../../../services/supabase/SupabaseAuth";

import AsyncStorage from "@react-native-async-storage/async-storage";
import { Colors, FontSize } from "../../../../../globalStyles";
import DButton from "../../../ui/atoms/DButton";
import DTextInput from "../../../ui/atoms/DTextInput";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import PasswordValidationSection from "../../../ui/molecules/PasswordValidationSection";
import SocialLoginSection from "../../../ui/molecules/SocialLoginSection";
import styles from "./styles";
import { useNavigation } from "@react-navigation/native";
import { useToast } from "react-native-toast-notifications";
import { KeyboardHiddenContent } from "../../../../helpers/Utils/KeyboardHiddenWrapper";
import { Screens } from "../../../../dataTypes";
import {
  createProfileWithEmail,
  createProfileWithPhone,
  getCurrentScreen,
} from "../../../../services/ProfileServices/ProfileService";
import { Checkbox } from "react-native-paper";
import { handlePhoneNumberforSignUp } from "../../../../helpers/Utils/Utils";

const SignUpScreen: FC = () => {
  const navigation =
    useNavigation<
      AuthStackScreenProps<ScreenNames.SignUpScreen>["navigation"]
    >();

  useEffect(() => {
    const backAction = () => {
      navigation.navigate(ScreenNames.GetStartScreen);
      return true;
    };

    const backHandler = BackHandler.addEventListener(
      "hardwareBackPress",
      backAction
    );

    return () => backHandler.remove();
  }, []);

  const toast = useToast();

  const [passwordVisibility, setPasswordVisibility] = useState<boolean>(true);
  const [confirmPasswordVisibility, setConfirmPasswordVisibility] =
    useState<boolean>(true);
  const [password, setPassword] = useState<string>("");
  const [confirmPassword, setConfirmPassword] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [isEmailFieldEmpty, setIsEmailFieldEmpty] = useState<boolean>(false);
  const [isPasswordFieldEmpty, setIsPasswordFieldEmpty] =
    useState<boolean>(false);
  const [isConfirmPasswordFieldEmpty, setIsConfirmPasswordFieldEmpty] =
    useState<boolean>(false);
  const [acceptPrivacyPolicy, setAcceptPrivacyPolicy] =
    useState<boolean>(false);

  const [passwordValidation, setPasswordValidation] = useState({
    lowercase: false,
    uppercase: false,
    number: false,
    length: false,
  });

  const [isLoading, setIsLoading] = useState<boolean>(false);

  const isEmail = (email: string) => {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailPattern.test(email);
  };

  const isPhoneNumber = (number: string) => {
    const phonePattern = /^(?:\+94|94|0)?7\d{8}$/; ///^\d{1,3}\d{7,14}$/
    return phonePattern.test(number);
  };

  const validatePassword = (password: string) => {
    const results = {
      lowercase: /[a-z]/.test(password),
      uppercase: /[A-Z]/.test(password),
      number: /\d/.test(password),
      length: password.length >= 8,
    };
    setPasswordValidation(results);
  };

  useEffect(() => {
    validatePassword(password);
  }, [password]);

  const onPressVisibleIcon = () => {
    setPasswordVisibility(!passwordVisibility);
  };

  const onPressConfirmPasswordVisibleIcon = () => {
    setConfirmPasswordVisibility(!confirmPasswordVisibility);
  };

  const navigateToLogInScreen = () => {
    setIsEmailFieldEmpty(false);
    setIsPasswordFieldEmpty(false);
    setIsConfirmPasswordFieldEmpty(false);
    setEmail("");
    setPassword("");
    setConfirmPassword("");
    navigation.push(ScreenNames.LogInScreen);
  };

  const navigateToEmailVerificationScreen = () => {
    navigation.navigate(ScreenNames.SelectEmailScreen, {
      enteredEmail: email,
      disabled: false,
    });
  };

  const navigateToPhoneVerificationScreen = (fullPhoneNumber: string) => {
    navigation.navigate(ScreenNames.VerifyPhoneScreen, {
      selectedNumber: fullPhoneNumber,
      disabled: false,
    });
  };

  const navigateToSignUp = (
    screen: ScreenNames.SummaryScreen | ScreenNames.HomeScreen
  ) => {
    setIsLoading(true);
    try {
      if (
        screen === ScreenNames.SummaryScreen ||
        screen === ScreenNames.HomeScreen
      ) {
        if (screen === ScreenNames.SummaryScreen) {
          navigation.navigate(screen);
        } else {
          navigation.navigate(screen, {
            screen: ScreenNames.SuggestionsScreen,
          });
        }
      }
    } catch (error) {
      console.error("Navigation error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const onPressSignUp = () => {
    if (email && password && confirmPassword) {
      if (isEmail(email)) {
        validatePassword(password);
        if (
          passwordValidation.lowercase === true &&
          passwordValidation.uppercase === true &&
          passwordValidation.number === true &&
          passwordValidation.length === true &&
          password === confirmPassword
        ) {
          setIsLoading(true);
          signUpWithEmail(email, password).then(async (response) => {
            if (response.error) {
              setIsLoading(false);
              if (response.error.message === "User already registered") {
                toast.show("User already have an account!, try logging in", {
                  type: "danger",
                });
              } else {
                toast.show("Something went wrong!", {
                  type: "danger",
                });
              }
              console.log("Error", response.error);
            } else {
              await createProfileWithEmail(response.user?.id as string, email);
              AsyncStorage.setItem("user_token", response.user?.id as string);
              setEmail("");
              setPassword("");
              setConfirmPassword("");
              setIsEmailFieldEmpty(false);
              setIsPasswordFieldEmpty(false);
              setIsConfirmPasswordFieldEmpty(false);
              navigateToEmailVerificationScreen();
              setIsLoading(false);
            }
          });
        } else if (
          !passwordValidation.lowercase ||
          !passwordValidation.uppercase ||
          !passwordValidation.number ||
          !passwordValidation.length
        ) {
          setIsLoading(false);
          toast.show("Password does not meet the requirements!", {
            type: "danger",
          });
        } else if (password !== confirmPassword) {
          setIsLoading(false);
          toast.show("Password do not match!", {
            type: "danger",
          });
        }
      } else if (isPhoneNumber(email)) {
        validatePassword(password);
        if (
          passwordValidation.lowercase === true &&
          passwordValidation.uppercase === true &&
          passwordValidation.number === true &&
          passwordValidation.length === true &&
          password === confirmPassword
        ) {
          setIsLoading(true);

          const countryCode = "+94";
          const phoneNumber = handlePhoneNumberforSignUp(email);
          const fullPhoneNumber = `${countryCode}${phoneNumber}`;

          signUpWithPhone(fullPhoneNumber, password).then(async (response) => {
            if (response.error) {
              setIsLoading(false);
              if (response.error.message === "User already registered") {
                toast.show("User already have an account!, try logging in", {
                  type: "danger",
                });
              } else {
                toast.show("Something went wrong!", {
                  type: "danger",
                });
              }
              console.log("Error", response.error);
            } else {
              sendOTPForPhoneVerification(fullPhoneNumber).then((otpResponse) => {
                if (otpResponse.error) {
                  setIsLoading(false);
                  toast.show("Something went wrong!", {
                    type: "danger",
                  });
                  console.log("OTP Error:", otpResponse.error);
                } else {
                  AsyncStorage.setItem(
                    "user_token",
                    response.user?.id as string
                  );
                  setEmail("");
                  setPassword("");
                  setConfirmPassword("");
                  setIsEmailFieldEmpty(false);
                  setIsPasswordFieldEmpty(false);
                  setIsConfirmPasswordFieldEmpty(false);
                  navigateToPhoneVerificationScreen(fullPhoneNumber);
                  setIsLoading(false);
                }
              });
            }
          });
        } else if (
          !passwordValidation.lowercase ||
          !passwordValidation.uppercase ||
          !passwordValidation.number ||
          !passwordValidation.length
        ) {
          setIsLoading(false);
          toast.show("Password does not meet the requirements!", {
            type: "warning",
          });
        } else if (password !== confirmPassword) {
          setIsLoading(false);
          toast.show("Password do not match!", {
            type: "danger",
          });
        }
      } else {
        toast.show("Invalid Email or Phone Number!", {
          type: "danger",
        });
      }
    }
    if (!email) {
      setIsEmailFieldEmpty(true);
    }
    if (!password) {
      setIsPasswordFieldEmpty(true);
    }
    if (!confirmPassword) {
      setIsConfirmPasswordFieldEmpty(true);
    }
  };

  const {
    container,
    topGradientView,
    heading,
    socialLoginSection,
    dividerWrapper,
    filterDivider,
    orText,
    inputWrapper,
    forgotPasswordText,
    dontHaveAccountTextWrapper,
    signUpText,
  } = styles();
  const { height } = Dimensions.get("screen");
  return (
    <ImageBackground
      source={require("../../../../assets/splash_gradient.png")}
      style={container}
    >
      <View
        style={[
          topGradientView,
          {
            paddingTop: height > 800 ? (Platform.OS === "ios" ? 20 : 10) : 0,
          },
        ]}
      >
        <KeyboardAwareScrollView
          showsHorizontalScrollIndicator={false}
          showsVerticalScrollIndicator={false}
        >
          <View style={{ flex: 8 }}>
            <Text style={heading}>Sign Up to KumKum</Text>
            <KeyboardHiddenContent>
              <View style={socialLoginSection}>
                <SocialLoginSection
                  isSignUp={true}
                  navigationFunction={navigateToSignUp}
                  isSocialLoading={isLoading}
                  setIsSocialLoading={setIsLoading}
                />
                <View style={dontHaveAccountTextWrapper}>
                  <Text style={forgotPasswordText}>
                    By continuing, you agree to our
                    {"  "}
                  </Text>
                  <Text
                    onPress={() => {
                      Linking.openURL("https://kumkum.ca/terms-page");
                    }}
                    style={signUpText}
                  >
                    Terms & Conditions
                  </Text>
                </View>
              </View>
              <View style={dividerWrapper}>
                <View style={filterDivider} />
                <Text style={orText}>Or</Text>
                <View style={filterDivider} />
              </View>
            </KeyboardHiddenContent>
          </View>
          <View style={{ paddingTop: 60, flex: 6 }}>
            <View style={inputWrapper}>
              <DTextInput
                value={email}
                placeholder="Email or phone number"
                placeholderTextColor={Colors.primary600}
                onChangeText={(text) => {
                  setEmail(text);
                  setIsEmailFieldEmpty(false);
                }}
                isFieldEmpty={isEmailFieldEmpty}
                textContentType="emailAddress"
              />
            </View>
            <View style={inputWrapper}>
              <DTextInput
                value={password}
                placeholder="Password"
                secureTextEntry={passwordVisibility}
                placeholderTextColor={Colors.primary600}
                enableIcon
                iconName={passwordVisibility ? "eye-off" : "eye"}
                onPressIcon={onPressVisibleIcon}
                onChangeText={(text) => {
                  setPassword(text);
                  setIsPasswordFieldEmpty(false);
                }}
                isFieldEmpty={isPasswordFieldEmpty}
                textContentType="password"
              />
              <View>
                <PasswordValidationSection
                  passwordValidation={passwordValidation}
                />
              </View>
            </View>
            <View style={inputWrapper}>
              <DTextInput
                value={confirmPassword}
                placeholder="Confirm Password"
                secureTextEntry={confirmPasswordVisibility}
                placeholderTextColor={Colors.primary600}
                enableIcon
                iconName={confirmPasswordVisibility ? "eye-off" : "eye"}
                onPressIcon={onPressConfirmPasswordVisibleIcon}
                onChangeText={(text) => {
                  setConfirmPassword(text);
                  setIsConfirmPasswordFieldEmpty(false);
                }}
                isFieldEmpty={isConfirmPasswordFieldEmpty}
                textContentType="password"
              />
            </View>

            <View style={{ flexDirection: "row", alignItems: "center" }}>
              <Checkbox.Android
                status={acceptPrivacyPolicy ? "checked" : "unchecked"}
                onPress={() => setAcceptPrivacyPolicy(!acceptPrivacyPolicy)}
                color={Colors.primary300}
                uncheckedColor={Colors.primary600}
              />
              <View style={{ flexDirection: "row", alignContent: "center" }}>
                <Text
                  style={{
                    color: Colors.primary300,
                  }}
                >
                  Agree to{" "}
                </Text>
                <Text
                  style={{
                    textDecorationLine: "underline",
                    color: Colors.primary300,
                  }}
                  onPress={() => {
                    Linking.openURL("https://kumkum.ca/terms-page");
                  }}
                >
                  Terms & Conditions
                </Text>
              </View>
            </View>
          </View>
          <View style={{ marginTop: 40, flex: 4, bottom: 0 }}>
            <View>
              <DButton
                title="Sign Up"
                isPrimary
                onPress={onPressSignUp}
                isLoading={isLoading}
                isDisabled={isLoading || !acceptPrivacyPolicy}
              />
            </View>
            <View style={dontHaveAccountTextWrapper}>
              <Text style={forgotPasswordText}>Already have an account?</Text>
              <Text style={signUpText} onPress={navigateToLogInScreen}>
                {" "}
                Log In
              </Text>
            </View>
          </View>

          <View
            style={{
              paddingBottom: 20,
            }}
          >
            <Text
              style={{
                color: "#fff",
                fontSize: FontSize.sizeXS,
                textAlign: "center",
                marginTop: 10,
              }}
            >
              Made In Jaffna
            </Text>
          </View>
        </KeyboardAwareScrollView>
      </View>
    </ImageBackground>
  );
};

export default SignUpScreen;
