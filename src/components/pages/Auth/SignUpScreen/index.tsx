import { Alert, Image, ScrollView, Text, View } from "react-native";
import { AuthStackScreenProps, ScreenNames } from "../../../../navigationTypes";
import React, { FC, useEffect, useState } from "react";
import {
  signUpWithEmail,
  signUpWithPhone,
} from "../../../../services/supabase/SupabaseAuth";

import AsyncStorage from "@react-native-async-storage/async-storage";
import { Colors } from "../../../../../globalStyles";
import DButton from "../../../ui/atoms/DButton";
import DTextInput from "../../../ui/atoms/DTextInput";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import PasswordValidationSection from "../../../ui/molecules/PasswordValidationSection";
import SocialLoginSection from "../../../ui/molecules/SocialLoginSection";
import styles from "./styles";
import { useNavigation } from "@react-navigation/native";
import { useToast } from "react-native-toast-notifications";

const SignUpScreen: FC = () => {
  const navigation =
    useNavigation<
      AuthStackScreenProps<ScreenNames.SignUpScreen>["navigation"]
    >();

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

  const [passwordValidation, setPasswordValidation] = useState({
    lowercase: false,
    uppercase: false,
    number: false,
    length: false,
  });

  const isEmail = (email: string) => {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailPattern.test(email);
  };

  const isPhoneNumber = (number: string) => {
    const phonePattern = /^\+\d{1,2}\d{7,14}$/;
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
    navigation.navigate(ScreenNames.LogInScreen);
  };

  const navigateToEmailVerificationScreen = () => {
    navigation.navigate(ScreenNames.SelectEmailScreen, {
      enteredEmail: email,
    });
  };

  const navigateToPhoneVerificationScreen = () => {
    navigation.navigate(ScreenNames.SelectNumberScreen, {
      enteredEmail: email,
    });
  };

  const onPressSignUp = () => {
    setIsEmailFieldEmpty(false);
    setIsPasswordFieldEmpty(false);
    setIsConfirmPasswordFieldEmpty(false);
    if (email && password && confirmPassword && isEmail(email)) {
      validatePassword(password);
      if (
        passwordValidation.lowercase === true &&
        passwordValidation.uppercase === true &&
        passwordValidation.number === true &&
        passwordValidation.length === true &&
        password === confirmPassword
      ) {
        signUpWithEmail(email, password).then((response) => {
          if (response.error) {
            console.log(response.error);
          } else {
            AsyncStorage.setItem("user_token", response.user?.id as string);
            navigateToEmailVerificationScreen();
            setEmail("");
            setPassword("");
            setConfirmPassword("");
            setIsEmailFieldEmpty(false);
            setIsPasswordFieldEmpty(false);
            setIsConfirmPasswordFieldEmpty(false);
          }
        });
      } else if (password !== confirmPassword) {
        toast.show("Password do not match!", {
          type: "danger",
        });
      } else {
        toast.show("Password does not meet the requirements!", {
          type: "warning",
        });
      }
    } else if (email && password && confirmPassword && isPhoneNumber(email)) {
      validatePassword(password);
      if (
        passwordValidation.lowercase === true &&
        passwordValidation.uppercase === true &&
        passwordValidation.number === true &&
        passwordValidation.length === true &&
        password === confirmPassword
      ) {
        signUpWithPhone(email, password).then((response) => {
          if (response.error) {
            console.log(response.error);
          } else {
            navigateToPhoneVerificationScreen();
            setEmail("");
            setPassword("");
            setConfirmPassword("");
            setIsEmailFieldEmpty(false);
            setIsPasswordFieldEmpty(false);
            setIsConfirmPasswordFieldEmpty(false);
          }
        });
      } else if (password !== confirmPassword) {
        toast.show("Password do not match!", {
          type: "danger",
        });
      } else {
        toast.show("Password does not meet the requirements!", {
          type: "warning",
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
    gradientView,
    innerGradientView,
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
  return (
    <View style={container}>
      <View style={gradientView}>
        <Image
          style={innerGradientView}
          resizeMode="cover"
          source={require("../../../../assets/splash_gradient.png")}
        />
      </View>
      <ScrollView style={topGradientView}>
        <KeyboardAwareScrollView>
          <View style={{ flex: 8 }}>
            <Text style={heading}>Sign Up to Everfound</Text>
            <View style={socialLoginSection}>
              <SocialLoginSection />
            </View>
            <View style={dividerWrapper}>
              <View style={filterDivider} />
              <Text style={orText}>Or</Text>
              <View style={filterDivider} />
            </View>
          </View>
          <View style={{ paddingTop: 60, flex: 6 }}>
            <View style={inputWrapper}>
              <DTextInput
                placeholder="Phone number or Email"
                placeholderTextColor={Colors.primary600}
                onChangeText={(text) => setEmail(text)}
                isFieldEmpty={isEmailFieldEmpty}
                textContentType="emailAddress"
              />
            </View>
            <View style={inputWrapper}>
              <DTextInput
                placeholder="Password"
                secureTextEntry={passwordVisibility}
                placeholderTextColor={Colors.primary600}
                enableIcon
                iconName={passwordVisibility ? "eye-off" : "eye"}
                onPressIcon={onPressVisibleIcon}
                onChangeText={(text) => setPassword(text)}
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
                placeholder="Confirm Password"
                secureTextEntry={confirmPasswordVisibility}
                placeholderTextColor={Colors.primary600}
                enableIcon
                iconName={confirmPasswordVisibility ? "eye-off" : "eye"}
                onPressIcon={onPressConfirmPasswordVisibleIcon}
                onChangeText={(text) => setConfirmPassword(text)}
                isFieldEmpty={isConfirmPasswordFieldEmpty}
                textContentType="password"
              />
            </View>
          </View>
          <View style={{ marginTop: 40, flex: 4, bottom: 0 }}>
            <View>
              <DButton title="Sign Up" isPrimary onPress={onPressSignUp} />
            </View>
            <View style={dontHaveAccountTextWrapper}>
              <Text style={forgotPasswordText}>Already have an account?</Text>
              <Text style={signUpText} onPress={navigateToLogInScreen}>
                {" "}
                Log In
              </Text>
            </View>
          </View>
        </KeyboardAwareScrollView>
      </ScrollView>
    </View>
  );
};

export default SignUpScreen;
