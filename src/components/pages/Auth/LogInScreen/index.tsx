import { AuthStackScreenProps, ScreenNames } from "../../../../navigationTypes";
import { Image, Text, View } from "react-native";
import React, { FC, useState } from "react";
import {
  signInWithEmail,
  signInWithPhone,
} from "../../../../services/supabase/SupabaseAuth";

import AsyncStorage from "@react-native-async-storage/async-storage";
import { Colors } from "../../../../../globalStyles";
import DButton from "../../../ui/atoms/DButton";
import DTextInput from "../../../ui/atoms/DTextInput";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import SocialLoginSection from "../../../ui/molecules/SocialLoginSection";
import styles from "./styles";
import { useNavigation } from "@react-navigation/native";
import { useToast } from "react-native-toast-notifications";

const LogInScreen: FC = () => {
  const navigation =
    useNavigation<
      AuthStackScreenProps<ScreenNames.LogInScreen>["navigation"]
    >();

  const toast = useToast();
  const [passwordVisibility, setPasswordVisibility] = useState<boolean>(true);
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [isEmailFieldEmpty, setIsEmailFieldEmpty] = useState<boolean>(false);
  const [isPasswordFieldEmpty, setIsPasswordFieldEmpty] =
    useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const onPressVisibleIcon = () => {
    setPasswordVisibility(!passwordVisibility);
  };
  

  const navigateToSignUpScreen = () => {
    setIsEmailFieldEmpty(false);
    setIsPasswordFieldEmpty(false);
    setPassword("");
    setEmail("");
    navigation.navigate(ScreenNames.SignUpScreen);
  };

  const navigateToForgetPasswordSection = () => {
    navigation.navigate(ScreenNames.RequestCodeScreen, {
      selectedEmail: email ? email : "",
    });
  };

  const navigateToSuggestionsScreen = () => {
    navigation.navigate(ScreenNames.SuggestionsScreen);
  };

  const isEmail = (email: string) => {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailPattern.test(email);
  };

  const isPhoneNumber = (number: string) => {
    const phonePattern = /^\d{1,3}\d{7,14}$/;
    return phonePattern.test(number);
  };

  const onPressLogIn = () => {
    if (email && password) {
      if (isEmail(email)) {
        setIsLoading(true);
        signInWithEmail(email, password).then((res) => {
          if (res.error) {
            setIsLoading(false);
            toast.show("Invalid Credentials!", {
              type: "danger",
            });
          } else {
            AsyncStorage.setItem(
              "access_token",
              res.data.session?.access_token || ""
            );
            AsyncStorage.setItem(
              "refresh_token",
              res.data.session?.refresh_token || ""
            );
            AsyncStorage.setItem("user_token", res.data.user?.id as string);
            navigation.navigate(ScreenNames.SuggestionsScreen);
            setPassword("");
            setEmail("");
            setIsLoading(false);
          }
        });
      } else if (isPhoneNumber(email)) {
        setIsLoading(true);
        signInWithPhone(email, password).then((res) => {
          if (res.error) {
            setIsLoading(false);
            toast.show("Invalid Credentials!", {
              type: "danger",
            });
          } else {
            AsyncStorage.setItem(
              "access_token",
              res.data.session?.access_token || ""
            );
            AsyncStorage.setItem(
              "refresh_token",
              res.data.session?.refresh_token || ""
            );
            AsyncStorage.setItem("user_token", res.data.user?.id as string);
            navigation.navigate(ScreenNames.SuggestionsScreen);
            setPassword("");
            setEmail("");
            setIsLoading(false);
          }
        });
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
      <View style={topGradientView}>
        <KeyboardAwareScrollView>
          <View style={{ flex: 6 }}>
            <Text style={heading}>Log In to Everfound</Text>
            <View style={socialLoginSection}>
              <SocialLoginSection
                navigationFunction={navigateToSuggestionsScreen}
              />
            </View>
            <View style={dividerWrapper}>
              <View style={filterDivider} />
              <Text style={orText}>Or</Text>
              <View style={filterDivider} />
            </View>
          </View>
          <View style={{ paddingTop: 60, flex: 4 }}>
            <View style={inputWrapper}>
              <DTextInput
                value={email}
                placeholder="Email or phone number (e.g., 94 XXX XXX XXX)"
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
            </View>
          </View>
          <View style={{ marginTop: 40, flex: 2, bottom: 0 }}>
            <View>
              <DButton
                title="Log In"
                onPress={onPressLogIn}
                isPrimary
                isLoading={isLoading}
              />
            </View>
            <View>
              <Text
                style={forgotPasswordText}
                onPress={navigateToForgetPasswordSection}
              >
                Forgot Password?
              </Text>
            </View>
            <View style={dontHaveAccountTextWrapper}>
              <Text style={forgotPasswordText}>Don't have an account?</Text>
              <Text style={signUpText} onPress={navigateToSignUpScreen}>
                {" "}
                Sign Up
              </Text>
            </View>
          </View>
        </KeyboardAwareScrollView>
      </View>
    </View>
  );
};

export default LogInScreen;
