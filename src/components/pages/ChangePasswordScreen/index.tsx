import {
  Alert,
  Image,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import {
  CreateProfileScreenProps,
  ScreenNames,
} from "../../../navigationTypes";
import React, { FC, useEffect, useState } from "react";
import {
  changePassword,
  signOutUser,
  signUpWithEmail,
  signUpWithPhone,
} from "../../../services/supabase/SupabaseAuth";

import AsyncStorage from "@react-native-async-storage/async-storage";
import { Colors } from "../../../../globalStyles";
import DButton from "../../ui/atoms/DButton";
import DTextInput from "../../ui/atoms/DTextInput";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import PasswordValidationSection from "../../ui/molecules/PasswordValidationSection";
import SocialLoginSection from "../../ui/molecules/SocialLoginSection";
import styles from "./styles";
import { useNavigation, useRoute } from "@react-navigation/native";
import { useToast } from "react-native-toast-notifications";
import IconF from "react-native-vector-icons/Feather";

const ChangePasswordScreen: FC = () => {
  const navigation =
    useNavigation<
      CreateProfileScreenProps<ScreenNames.ChangePasswordScreen>["navigation"]
    >();

  const route =
    useRoute<
      CreateProfileScreenProps<ScreenNames.ChangePasswordScreen>["route"]
    >();

  const { email, phone } = route.params as {
    email: string | undefined;
    phone: string | undefined;
  };

  const toast = useToast();

  const [passwordVisibility, setPasswordVisibility] = useState<boolean>(true);
  const [confirmPasswordVisibility, setConfirmPasswordVisibility] =
    useState<boolean>(true);
  const [password, setPassword] = useState<string>("");
  const [confirmPassword, setConfirmPassword] = useState<string>("");
  const [isPasswordFieldEmpty, setIsPasswordFieldEmpty] =
    useState<boolean>(false);
  const [isConfirmPasswordFieldEmpty, setIsConfirmPasswordFieldEmpty] =
    useState<boolean>(false);
  const [currentPasswordVisibility, setCurrentPasswordVisibility] =
    useState<boolean>(true);
  const [currentPassword, setCurrentPassword] = useState<string>("");
  const [isCurrentPasswordFieldEmpty, setIsCurrentPasswordFieldEmpty] =
    useState<boolean>(false);

  const [passwordValidation, setPasswordValidation] = useState({
    lowercase: false,
    uppercase: false,
    number: false,
    length: false,
  });

  const [isLoading, setIsLoading] = useState<boolean>(false);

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

  const onPressCurrentVisibleIcon = () => {
    setCurrentPasswordVisibility(!currentPasswordVisibility);
  };

  const onPressConfirmPasswordVisibleIcon = () => {
    setConfirmPasswordVisibility(!confirmPasswordVisibility);
  };

  const onPress = async () => {
    if (currentPassword && password && confirmPassword) {
        validatePassword(password);
        if (
          passwordValidation.lowercase === true &&
          passwordValidation.uppercase === true &&
          passwordValidation.number === true &&
          passwordValidation.length === true &&
          password === confirmPassword
        ) {
          setIsLoading(true);
          await changePassword(email, phone, currentPassword, password).then((response) => {
              if (response?.success) {
                toast.show("Password updated successfully", {
                  type: "success",
                });
                signOut();
              } else {
                toast.show(response?.message, {
                  type: "danger",
                });
              }
          }).catch((error) => {
            console.log('Change Password Error',error);
            toast.show('Something went wrong!', {
              type: "danger",
            });
          }).finally(() => {
            setIsLoading(false);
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
    }
    if (!currentPassword) {
      setIsConfirmPasswordFieldEmpty(true);
    }
    if (!password) {
      setIsPasswordFieldEmpty(true);
    }
    if (!confirmPassword) {
      setIsConfirmPasswordFieldEmpty(true);
    }
  };

  const signOut = async () => {
    const isSignedOut = await signOutUser();
    if (isSignedOut) {
      navigation.navigate(ScreenNames.LogInScreen);
    } else {
      toast.show("Something went wrong!", {
        type: "danger",
      });
    }
  };

  const {
    container,
    gradientView,
    innerGradientView,
    topGradientView,
    heading,
    inputWrapper,
    navigationWrapper,
    iconView,
    navigationText,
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
      <ScrollView style={topGradientView}>
        <KeyboardAwareScrollView>
          <View>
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
          </View>
          <View style={{ flex: 2 }}>
            <Text style={heading}>Change Password</Text>
          </View>
          <View style={{ paddingTop: 30, flex: 12 }}>
            <View style={inputWrapper}>
              <DTextInput
                value={currentPassword}
                placeholder="Enter current Password"
                secureTextEntry={currentPasswordVisibility}
                placeholderTextColor={Colors.primary600}
                enableIcon
                iconName={currentPasswordVisibility ? "eye-off" : "eye"}
                onPressIcon={onPressCurrentVisibleIcon}
                onChangeText={(text) => {
                  setCurrentPassword(text);
                  setIsCurrentPasswordFieldEmpty(false);
                }}
                isFieldEmpty={isCurrentPasswordFieldEmpty}
                textContentType="password"
              />
            </View>
            <View style={inputWrapper}>
              <DTextInput
                value={password}
                placeholder="Enter new Password"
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
              {password?.length > 0 && (
                <View>
                  <PasswordValidationSection
                    passwordValidation={passwordValidation}
                  />
                </View>
              )}
            </View>
            <View style={inputWrapper}>
              <DTextInput
                value={confirmPassword}
                placeholder="Confirm new Password"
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
          </View>
          <View style={{ marginTop: 60, flex: 4, bottom: 0 }}>
            <View>
              <DButton
                title="Reset Password"
                isPrimary
                onPress={onPress}
                isLoading={isLoading}
              />
            </View>
          </View>
        </KeyboardAwareScrollView>
      </ScrollView>
    </View>
  );
};

export default ChangePasswordScreen;
