import { Image, ScrollView, Text, TouchableOpacity, View } from "react-native";
import { AuthStackScreenProps, ScreenNames } from "../../../navigationTypes";
import React, { FC, useState } from "react";

import { Colors } from "../../../../globalStyles";
import DButton from "../../ui/atoms/DButton";
import DTextInput from "../../ui/atoms/DTextInput";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import styles from "./styles";
import { useNavigation, useRoute } from "@react-navigation/native";
import { useToast } from "react-native-toast-notifications";
import IconF from "react-native-vector-icons/Feather";
import { useGlobalContext } from "../../../context/globalStore";
import {
  isEmailExistOrNot,
  isPhoneExistOrNot,
} from "../../../services/ProfileServices/ProfileService";
import {
  updateUserEmail,
  updateUserPhone,
} from "../../../services/supabase/SupabaseAuth";
import {
  handlePhoneNumberforSignUp,
  validateEmailOrNot,
  validatePhoneOrNot,
} from "../../../helpers/Utils/Utils";
import { VerificationEnum } from "../../../types/EditProfile";

const ChangeAccountScreen: FC = () => {
  const navigation =
    useNavigation<
      AuthStackScreenProps<ScreenNames.ChangeAccountScreen>["navigation"]
    >();

  const route =
    useRoute<AuthStackScreenProps<ScreenNames.ChangeAccountScreen>["route"]>();

  const { isEmail } = route.params as { isEmail: boolean };

  const { authorization } = useGlobalContext();
  const title = isEmail
    ? authorization?.isEmailVerified
      ? "Change Email"
      : "Verify Email"
    : authorization?.isPhoneVerified
      ? "Change Phone"
      : "Verify Phone";

  const buttonName = isEmail
    ? authorization?.isEmailVerified
      ? "Change Email"
      : "Verify Email"
    : authorization?.isPhoneVerified
      ? "Change Phone"
      : "Verify Phone";

  const provider = isEmail ? "email" : "phone number";

  const isVerify = isEmail
    ? !authorization?.isEmailVerified
    : !authorization?.isPhoneVerified;

  const toast = useToast();

  const [isLoading, setIsLoading] = useState<boolean>(false);

  const [currentValue, setCurrentValue] = useState<string>("");
  const [newValue, setNewValue] = useState<string>("");

  const [confirmValue, setConfirmValue] = useState<string>("");

  const [isCurrentValueFieldEmpty, setIsCurrentValueFieldEmpty] = useState<{
    isFieldEmpty: boolean;
    errorText: string;
  }>({
    isFieldEmpty: false,
    errorText: "",
  });
  const [isNewValueFieldEmpty, setIsNewValueFieldEmpty] = useState<{
    isFieldEmpty: boolean;
    errorText: string;
  }>({
    isFieldEmpty: false,
    errorText: "",
  });
  const [isConfirmValueFieldEmpty, setIsConfirmValueFieldEmpty] = useState<{
    isFieldEmpty: boolean;
    errorText: string;
  }>({
    isFieldEmpty: false,
    errorText: "",
  });

  const onPressChange = async () => {
    try {
      if (!currentValue) {
        setIsCurrentValueFieldEmpty({
          isFieldEmpty: true,
          errorText: `Please enter current ${provider}`,
        });
        return;
      }

      if (!newValue) {
        setIsNewValueFieldEmpty({
          isFieldEmpty: true,
          errorText: `Please enter new ${provider}`,
        });
        return;
      }

      const countryCode = "+94";
      const phoneNumber = handlePhoneNumberforSignUp(currentValue);
      const fullPhoneNumber = `${countryCode}${phoneNumber}`;
      const _value = isEmail ? currentValue : fullPhoneNumber;

      if (isEmail ? !validateEmailOrNot(_value) : !validatePhoneOrNot(_value)) {
        setIsCurrentValueFieldEmpty({
          isFieldEmpty: true,
          errorText: `Please enter valid current ${provider}`,
        });
        return;
      }

      const newCountryCode = "+94";
      const newPhoneNumber = handlePhoneNumberforSignUp(newValue);
      const newFullPhoneNumber = `${newCountryCode}${newPhoneNumber}`;
      const _newValue = isEmail ? newValue : newFullPhoneNumber;

      if (
        isEmail
          ? !validateEmailOrNot(_newValue)
          : !validatePhoneOrNot(_newValue)
      ) {
        setIsNewValueFieldEmpty({
          isFieldEmpty: true,
          errorText: `Please enter valid new ${provider}`,
        });
        return;
      }

      if (isEmail ? currentValue?.toLowerCase()?.trim() === newValue?.toLowerCase()?.trim() : fullPhoneNumber?.toLowerCase()?.trim() === newFullPhoneNumber?.toLowerCase()?.trim()) {
        setIsNewValueFieldEmpty({
          isFieldEmpty: true,
          errorText: `Current and new ${provider} should not be same`,
        });
        return;
      }

      if(isEmail ? authorization?.email?.toLowerCase()?.trim() !== currentValue?.toLowerCase()?.trim() : authorization?.phone?.toLowerCase()?.trim() !== newPhoneNumber?.toLowerCase()?.trim()) {
        setIsCurrentValueFieldEmpty({
          isFieldEmpty: true,
          errorText: `Current ${provider} is not same as the one in your account`,
        });
        return;
      }

     await updateAccount(_newValue);
    } catch (error) {
      console.log("Error in ChangeAccountScreen: ", error);
    } finally {
      setIsLoading(false);
    }
  };

  const onPressVerify = async () => {
    try {
      if (!confirmValue) {
        setIsConfirmValueFieldEmpty({
          isFieldEmpty: true,
          errorText: `Please enter ${provider}`,
        });
        return;
      }

      const countryCode = "+94";
      const phoneNumber = handlePhoneNumberforSignUp(confirmValue);
      const fullPhoneNumber = `${countryCode}${phoneNumber}`;
      const _value = isEmail ? confirmValue : fullPhoneNumber;

      if (isEmail ? !validateEmailOrNot(_value) : !validatePhoneOrNot(_value)) {
        setIsConfirmValueFieldEmpty({
          isFieldEmpty: true,
          errorText: `Please enter valid ${provider}`,
        });
        return;
      }

      await updateAccount(_value);

    } catch (error) {
      console.log("Error in OTPVerificationScreen: ", error);
      toast.show("Something went wrong", {
        type: "danger",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const updateAccount = async (_value: string) => {
    try {
      setIsLoading(true);
      const res = isEmail
        ? await isEmailExistOrNot(_value)
        : await isPhoneExistOrNot(_value);
      if (res) {
        toast.show(`This ${provider} already exists`, {
          type: "danger",
        });
        return;
      }

      const apiCall = isEmail
        ? await updateUserEmail(_value)
        : await updateUserPhone(_value);

      if (apiCall?.error) {
        setIsConfirmValueFieldEmpty({
          isFieldEmpty: true,
          errorText: apiCall?.error?.message,
        });
        toast.show(apiCall?.error?.message, {
          type: "danger",
        });
        return;
      } else {
        toast.show(`A verification code has been sent to your ${provider}`, {
          type: "success",
        });
        navigation.navigate(ScreenNames.OTPVerificationScreen, {
          isEmail: isEmail,
          value: _value,
          type: isEmail
            ? isVerify ? VerificationEnum.verifiyEmail : VerificationEnum.changeEmail
            : isVerify ? VerificationEnum.verifiyPhone : VerificationEnum.changePhone,
        });
        setConfirmValue("");
        setIsConfirmValueFieldEmpty({
          isFieldEmpty: false,
          errorText: "",
        });
      }
    } catch (error) {
      console.log("Error in updating account: ", error);
      toast.show("Something went wrong", {
        type: "danger",
      });
    } finally {
      setIsLoading(false);
      setIsConfirmValueFieldEmpty({
        isFieldEmpty: false,
        errorText: "",
      })
      setIsCurrentValueFieldEmpty({
        isFieldEmpty: false,
        errorText: "",
      });
      setIsNewValueFieldEmpty({
        isFieldEmpty: false,
        errorText: "",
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
      <ScrollView style={topGradientView} keyboardShouldPersistTaps="handled" 
      keyboardDismissMode="on-drag"
      showsVerticalScrollIndicator={false}
      
      >
   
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
            <Text style={heading}>{title}</Text>
          </View>
          <View style={{ paddingTop: 30, flex: 12 }}>
            {isVerify ? (
              <View style={inputWrapper}>
                {!isEmail && (
                  <Text style={{ color: Colors.primary600 }}>+94</Text>
                )}
                <View style={{ flex: 1 }}>
                  <DTextInput
                    value={confirmValue}
                    placeholder={`Enter ${provider}`}
                    placeholderTextColor={Colors.primary600}
                    onChangeText={(text) => {
                      setConfirmValue(text);
                      setIsConfirmValueFieldEmpty({
                        isFieldEmpty: false,
                        errorText: "",
                      });
                    }}
                    isFieldEmpty={isConfirmValueFieldEmpty?.isFieldEmpty}
                    emptyFieldText={isConfirmValueFieldEmpty?.errorText?.toString()}
                    textContentType={
                      provider === "email" ? "emailAddress" : "telephoneNumber"
                    }
                  />
                </View>
              </View>
            ) : (
              <>
                <View style={inputWrapper}>
                  {!isEmail && (
                    <Text style={{ color: Colors.primary600 }}>+94</Text>
                  )}
                  <View style={{ flex: 1 }}>
                    <DTextInput
                      value={currentValue}
                      placeholder={`Enter current ${provider}`}
                      placeholderTextColor={Colors.primary600}
                      onChangeText={(text) => {
                        setCurrentValue(text);
                        setIsCurrentValueFieldEmpty({
                          isFieldEmpty: false,
                          errorText: "",
                        });
                      }}
                      isFieldEmpty={isCurrentValueFieldEmpty?.isFieldEmpty}
                      emptyFieldText={isCurrentValueFieldEmpty?.errorText?.toString()}
                      textContentType={
                        provider === "email"
                          ? "emailAddress"
                          : "telephoneNumber"
                      }
                    />
                  </View>
                </View>
                <View style={inputWrapper}>
                  {!isEmail && (
                    <Text style={{ color: Colors.primary600 }}>+94</Text>
                  )}
                  <View style={{ flex: 1 }}>
                    <DTextInput
                      value={newValue}
                      placeholder={`Enter new ${provider}`}
                      placeholderTextColor={Colors.primary600}
                      onChangeText={(text) => {
                        setNewValue(text);
                        setIsNewValueFieldEmpty({
                          isFieldEmpty: false,
                          errorText: "",
                        });
                      }}
                      isFieldEmpty={isNewValueFieldEmpty?.isFieldEmpty}
                      emptyFieldText={isNewValueFieldEmpty?.errorText?.toString()}
                      textContentType={
                        provider === "email"
                          ? "emailAddress"
                          : "telephoneNumber"
                      }
                    />
                  </View>
                </View>
              </>
            )}
          </View>
          <View style={{ marginTop: 20, flex: 4, bottom: 0 }}>
            <View>
              <DButton
                title={buttonName}
                isPrimary
                onPress={() => (isVerify ? onPressVerify() : onPressChange())}
                isLoading={isLoading}
              />
            </View>
          </View>
       
      </ScrollView>
    </View>
  );
};

export default ChangeAccountScreen;
