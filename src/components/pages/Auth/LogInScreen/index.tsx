import { AuthStackScreenProps, ScreenNames } from "../../../../navigationTypes";
import {
  ActivityIndicator,
  BackHandler,
  Dimensions,
  Image,
  ImageBackground,
  Linking,
  Platform,
  Text,
  View,
} from "react-native";
import React, { FC, useEffect, useState } from "react";
import {
  signInWithEmail,
  signInWithPhone,
} from "../../../../services/supabase/SupabaseAuth";

import AsyncStorage from "@react-native-async-storage/async-storage";
import { Colors, FontSize } from "../../../../../globalStyles";
import DButton from "../../../ui/atoms/DButton";
import DTextInput from "../../../ui/atoms/DTextInput";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import SocialLoginSection from "../../../ui/molecules/SocialLoginSection";
import styles from "./styles";
import { useNavigation } from "@react-navigation/native";
import { useToast } from "react-native-toast-notifications";
import { getCurrentScreen } from "../../../../services/ProfileServices/ProfileService";
import { Screens } from "../../../../dataTypes";
import { KeyboardHiddenContent } from "../../../../helpers/Utils/KeyboardHiddenWrapper";
import { useGlobalContext } from "../../../../context/globalStore";
import { handlePhoneNumberforSignUp } from "../../../../helpers/Utils/Utils";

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
  const [isSocialLoading, setIsSocialLoading] = useState<boolean>(false);
  const { handleFetchUserData } = useGlobalContext();

  const onPressVisibleIcon = () => {
    setPasswordVisibility(!passwordVisibility);
  };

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

  const navigateToSignUpScreen = () => {
    setIsEmailFieldEmpty(false);
    setIsPasswordFieldEmpty(false);
    setPassword("");
    setEmail("");
    navigation.navigate(ScreenNames.SignUpScreen);
  };

  const navigateToForgetPasswordSection = () => {
    let _value = "";
    if (isPhoneNumber(email)) {
      const countryCode = "+94";
      const phoneNumber = handlePhoneNumberforSignUp(email);
      _value = `${countryCode}${phoneNumber}`;
    } else if (isEmail(email)) {
      _value = email;
    } else if (email === "" || email.length <= 0) {
      _value = "";
    } else {
      toast.show("Invalid Email or Phone Number!", {
        type: "danger",
      });
      return;
    }
    navigation.navigate(ScreenNames.RequestCodeScreen, {
      selectedEmail: _value ? _value : "",
    });
  };

  const navigateToLogin = async (
    screen: ScreenNames.SummaryScreen | ScreenNames.HomeScreen
  ) => {
    if (
      screen === ScreenNames.SummaryScreen ||
      screen === ScreenNames.HomeScreen
    ) {
      try {
        setIsLoading(true);
        if (screen === ScreenNames.SummaryScreen) {
          handleFetchUserData();
          await signUpContinue();
        } else {
          navigation.navigate(screen, {
            screen: ScreenNames.SuggestionsScreen,
          });
        }
      } catch (error) {
        console.log("Error in navigate to login", error);
      } finally {
        setIsLoading(false);
      }
    }
  };

  const isEmail = (email: string) => {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailPattern.test(email);
  };

  const isPhoneNumber = (number: string) => {
    const phonePattern = /^(?:\+94|94|0)?7\d{8}$/; ///^\d{1,3}\d{7,14}$/
    return phonePattern.test(number);
  };

  const signUpContinue = async () => {
    const response = await getCurrentScreen();
    if (response.error) {
      console.log("Error in getting current screen", response.error);
    } else {
      if (response.data) {
        if (response.data[0].currentScreen === Screens.SelectRoleScreen) {
          navigation.navigate(ScreenNames.SelectRoleScreen);
        } else if (
          response.data[0].currentScreen === Screens.ShareLocationScreen
        ) {
          navigation.navigate(ScreenNames.ShareLocationScreen);
        } else if (
          response.data[0].currentScreen === Screens.ProfileNameScreen
        ) {
          navigation.navigate(ScreenNames.ProfileNameScreen);
        } else if (
          response.data[0].currentScreen === Screens.GenderSelectionScreen
        ) {
          navigation.navigate(ScreenNames.GenderSelectionScreen);
        } else if (
          response.data[0].currentScreen === Screens.GenderPreferenceScreen
        ) {
          navigation.navigate(ScreenNames.GenderPreferenceScreen);
        } else if (response.data[0].currentScreen === Screens.BirthDayScreen) {
          navigation.navigate(ScreenNames.BirthDayScreen);
        } else if (
          response.data[0].currentScreen === Screens.ProfilePictureMainScreen
        ) {
          navigation.navigate(ScreenNames.ProfilePictureMainScreen);
        } else if (response.data[0].currentScreen === Screens.EducationScreen) {
          navigation.navigate(ScreenNames.EducationScreen);
        } else if (response.data[0].currentScreen === Screens.CareerScreen) {
          navigation.navigate(ScreenNames.CareerScreen);
        } else if (
          response.data[0].currentScreen === Screens.SelectReligionScreen
        ) {
          navigation.navigate(ScreenNames.SelectReligionScreen);
        } else if (
          response.data[0].currentScreen === Screens.PreferedReligionScreen
        ) {
          navigation.navigate(ScreenNames.PreferedReligionScreen);
        } else if (
          response.data[0].currentScreen === Screens.HoroscopeMainScreen
        ) {
          navigation.navigate(ScreenNames.HoroscopeMainScreen);
        } else if (
          response.data[0].currentScreen === Screens.SelectHeightScreen
        ) {
          navigation.navigate(ScreenNames.SelectHeightScreen);
        } else if (
          response.data[0].currentScreen === Screens.QuickPicksScreen
        ) {
          navigation.navigate(ScreenNames.QuickPicksScreen);
        } else if (response.data[0].currentScreen === Screens.FavouriteScreen) {
          navigation.navigate(ScreenNames.FavouriteScreen);
        } else if (
          response.data[0].currentScreen === Screens.BioShareDetailsScreen
        ) {
          navigation.navigate(ScreenNames.BioShareDetailsScreen);
        } else if (
          response.data[0].currentScreen === Screens.ConfirmBioScreen
        ) {
          navigation.navigate(ScreenNames.ConfirmBioScreen);
        } else if (
          response.data[0].currentScreen === Screens.MainProfileScreen
        ) {
          navigation.navigate(ScreenNames.HomeScreen, {
            screen: ScreenNames.SuggestionsScreen,
          });
        }
      } else {
        navigation.navigate(ScreenNames.SummaryScreen);
      }
    }
  };

  const onPressLogIn = () => {
    if (email && password) {
      if (isEmail(email)) {
        setIsLoading(true);
        signInWithEmail(email, password)
          .then(async (res) => {
            if (res.error) {
              if (
                res.error?.message === "Account not verified" ||
                res.error?.message === "Email not confirmed"
              ) {
                toast.show("Account not verified, please verify your coount", {
                  type: "danger",
                });
                navigation.navigate(ScreenNames.SelectEmailScreen, {
                  enteredEmail: email,
                  disabled: true,
                });
              } else {
                toast.show("Invalid login credentials!", {
                  type: "danger",
                });
              }
            } else {
              if (res?.data) {
                AsyncStorage.setItem(
                  "access_token",
                  res.data.session?.access_token || ""
                );
                AsyncStorage.setItem(
                  "refresh_token",
                  res.data.session?.refresh_token || ""
                );
                AsyncStorage.setItem("user_token", res.data.user?.id as string);
              }
              await handleFetchUserData();
              await signUpContinue();
              setPassword("");
              setEmail("");
            }
          })
          .catch((error) => {
            console.log("Error in sign in with email", error);
          })
          .finally(() => {
            setIsLoading(false);
          });
      } else if (isPhoneNumber(email)) {
        setIsLoading(true);
        const countryCode = "+94";
        const phoneNumber = handlePhoneNumberforSignUp(email);
        const fullPhoneNumber = `${countryCode}${phoneNumber}`;

        signInWithPhone(fullPhoneNumber, password)
          .then(async (res) => {
            if (res.error) {
              if (
                res.error?.message === "Account not verified" ||
                res.error?.message === "Phone not confirmed"
              ) {
                toast.show("Account not verified", {
                  type: "danger",
                });
                navigation.navigate(ScreenNames.VerifyPhoneScreen, {
                  selectedNumber: email,
                  disabled: true,
                });
              } else {
                toast.show("Invalid Credentials!", {
                  type: "danger",
                });
              }
            } else {
              if (res?.data) {
                AsyncStorage.setItem(
                  "access_token",
                  res.data.session?.access_token || ""
                );
                AsyncStorage.setItem(
                  "refresh_token",
                  res.data.session?.refresh_token || ""
                );
                AsyncStorage.setItem("user_token", res.data.user?.id as string);
              }

              await signUpContinue();
              await handleFetchUserData();
              setPassword("");
              setEmail("");
            }
          })
          .catch((error) => {
            console.log("Error in sign in with phone", error);
          })
          .finally(() => {
            setIsLoading(false);
          });
      } else {
        toast.show("Invalid Email or Phone Number!", {
          type: "danger",
        });
        return;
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
    activityIndicator,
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
        {isLoading ? (
          <ActivityIndicator
            size="large"
            animating={true}
            color={Colors.primary000}
            style={activityIndicator}
          />
        ) : (
          <KeyboardAwareScrollView
          showsHorizontalScrollIndicator={false}
          showsVerticalScrollIndicator={false}
          >
            <View style={{ flex: 6 }}>
              <Text style={heading}>Log In to KumKum</Text>
              <KeyboardHiddenContent>
                <View style={socialLoginSection}>
                  <SocialLoginSection
                    isSignUp={false}
                    navigationFunction={navigateToLogin}
                    isSocialLoading={isSocialLoading}
                    setIsSocialLoading={setIsSocialLoading}
                  />
                </View>
                <View style={dividerWrapper}>
                  <View style={filterDivider} />
                  <Text style={orText}>Or</Text>
                  <View style={filterDivider} />
                </View>
              </KeyboardHiddenContent>
            </View>
            <View style={{ paddingTop: 60, flex: 4 }}>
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
              </View>
            </View>
            <View style={{ marginTop: 40, flex: 2, bottom: 0 }}>
              <View>
                <DButton
                  title="Log In"
                  onPress={onPressLogIn}
                  isPrimary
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
              <View>
                <Text
                  style={signUpText}
                  onPress={() => {
                    Linking.openURL("https://kumkum.ca/terms-page");
                  }}
                >
                  Terms & Conditions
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
        )}
      </View>
    </ImageBackground>
  );
};

export default LogInScreen;
