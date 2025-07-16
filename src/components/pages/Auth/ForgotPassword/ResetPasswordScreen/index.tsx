import {
  AuthStackScreenProps,
  ScreenNames,
} from "../../../../../navigationTypes";
import { Image, Text, View } from "react-native";
import React, { FC, useEffect, useState } from "react";

import { Colors } from "../../../../../../globalStyles";
import DButton from "../../../../ui/atoms/DButton";
import DTextInput from "../../../../ui/atoms/DTextInput";
import PasswordValidationSection from "../../../../ui/molecules/PasswordValidationSection";
import styles from "./styles";
import { updatePassword } from "../../../../../services/supabase/SupabaseAuth";
import { useNavigation } from "@react-navigation/native";
import { useToast } from "react-native-toast-notifications";

const ResetPasswordScreen: FC = () => {
  const navigation =
    useNavigation<
      AuthStackScreenProps<ScreenNames.ResetPasswordScreen>["navigation"]
    >();

  const [passwordVisibility, setPasswordVisibility] = useState<boolean>(true);
  const [confirmPasswordVisibility, setConfirmPasswordVisibility] =
    useState<boolean>(true);
  const [password, setPassword] = useState<string>("");
  const [confirmPassword, setConfirmPassword] = useState<string>("");
  const [passwordFieldEmpty, setPasswordFieldEmpty] = useState<boolean>(false);
  const [confirmPasswordFieldEmpty, setConfirmPasswordFieldEmpty] =
    useState<boolean>(false);

    const toast = useToast();

  const [passwordValidation, setPasswordValidation] = useState({
    lowercase: false,
    uppercase: false,
    number: false,
    length: false,
  });

  const validatePassword = (password: string) => {
    const results = {
      lowercase: /[a-z]/.test(password),
      uppercase: /[A-Z]/.test(password),
      number: /\d/.test(password),
      length: password.length >= 8,
    };
    setPasswordValidation(results);
    return (
      results.lowercase && results.uppercase && results.number && results.length
    );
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

  const onPressResetPassword = () => {
    setPasswordFieldEmpty(false);
    setConfirmPasswordFieldEmpty(false);
    if (!password) {
      setPasswordFieldEmpty(true);
    }
    if (!confirmPassword) {
      setConfirmPasswordFieldEmpty(true);
    }
    if (
      passwordValidation.uppercase &&
      passwordValidation.lowercase &&
      passwordValidation.number &&
      passwordValidation.length &&
      password === confirmPassword
    ) {
      updatePassword(password).then((response) => {
        if (response.error) {
          console.log("Error", response.error);
          toast.show("Failed to reset password. Please try again later.", {
            type: "danger",
          });
        } else {
          setPasswordFieldEmpty(false);
          setConfirmPasswordFieldEmpty(false);
          navigation.navigate(ScreenNames.LogInScreen);
          toast.show("Password reset successfully. Please log in.", {
            type: "success",
          });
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
          <Text style={heading}>Reset your Password</Text>
        </View>
        <View
          style={{
            flex: 2,
          }}
        >
          <DTextInput
            placeholder="Password"
            secureTextEntry={passwordVisibility}
            placeholderTextColor={Colors.primary600}
            enableIcon
            iconName={passwordVisibility ? "eye-off" : "eye"}
            onPressIcon={onPressVisibleIcon}
            onChangeText={(text) => setPassword(text)}
            isFieldEmpty={passwordFieldEmpty}
            textContentType="password"
          />
          <PasswordValidationSection passwordValidation={passwordValidation} />
        </View>
        <View style={{ flex: 6 }}>
          <DTextInput
            placeholder="Confirm Password"
            secureTextEntry={confirmPasswordVisibility}
            placeholderTextColor={Colors.primary600}
            enableIcon
            iconName={confirmPasswordVisibility ? "eye-off" : "eye"}
            onPressIcon={onPressConfirmPasswordVisibleIcon}
            onChangeText={(text) => setConfirmPassword(text)}
            isFieldEmpty={confirmPasswordFieldEmpty}
            textContentType="password"
          />
        </View>
        <View
          style={{
            bottom: 0,
            position: "absolute",
            width: "100%",
            alignSelf: "center",
          }}
        >
          <View>
            <DButton
              title="Reset Password"
              onPress={onPressResetPassword}
              isPrimary
            />
          </View>
        </View>
      </View>
    </View>
  );
};

export default ResetPasswordScreen;
