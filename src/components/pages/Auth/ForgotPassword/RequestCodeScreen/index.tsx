import {
  AuthStackScreenProps,
  ScreenNames,
} from "../../../../../navigationTypes";
import { Image, Text, View } from "react-native";
import React, { FC, useState } from "react";
import { useNavigation, useRoute } from "@react-navigation/native";

import { Colors } from "../../../../../../globalStyles";
import DButton from "../../../../ui/atoms/DButton";
import DTextInput from "../../../../ui/atoms/DTextInput";
import {
  sendPasswordResetEmail,
  sendPasswordResetPhone,
  userProviderNotSocial,
} from "../../../../../services/supabase/SupabaseAuth";
import styles from "./styles";
import { useToast } from "react-native-toast-notifications";
import { VerificationEnum } from "../../../../../types/EditProfile";
import { handlePhoneNumberforSignUp } from "../../../../../helpers/Utils/Utils";

const RequestCodeScreen: FC = () => {
  const toast = useToast();

  const navigation =
    useNavigation<
      AuthStackScreenProps<ScreenNames.RequestCodeScreen>["navigation"]
    >();

  const route =
    useRoute<AuthStackScreenProps<ScreenNames.RequestCodeScreen>["route"]>();

  const [requestingEmail, setRequestingEmail] = useState<string>(
    route.params?.selectedEmail ?? ""
  );
  const [isEmailFieldEmpty, setIsEmailFieldEmpty] = useState<boolean>(false);

  const isEmail = (email: string) => {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailPattern.test(email);
  };

  const isPhoneNumber = (number: string) => {
    const phonePattern = /^(?:\+94|94|0)?7\d{8}$/; ///^\d{1,3}\d{7,14}$/
    return phonePattern.test(number);
  };

  const navigateToLogIn = () => {
    navigation.navigate(ScreenNames.LogInScreen);
  };

  const navigateToOtpScreen = async (isEmail: boolean, value: string) => {
    if (isEmail) {
      const { allowed } = await userProviderNotSocial(value);

      if (!allowed) {
        toast.show("This account is not registered email provider!", {
          type: "danger",
        });
        return;
      } else {
        navigation.push(ScreenNames.OTPVerificationScreen, {
          isEmail: isEmail,
          value: value,
          type: isEmail
            ? VerificationEnum.forgotEmail
            : VerificationEnum.forgotPhone,
        });
      }
    } else {
      navigation.push(ScreenNames.OTPVerificationScreen, {
        isEmail: isEmail,
        value: value,
        type: isEmail
          ? VerificationEnum.forgotEmail
          : VerificationEnum.forgotPhone,
      });
    }
  };

  const inPressRequestCode = async () => {
    const res =
      isEmail(requestingEmail) || isPhoneNumber(requestingEmail) ? true : false;
    if (res) {
      setIsEmailFieldEmpty(false);
      const _isEmail = isEmail(requestingEmail);

      const countryCode = "+94";
      const phoneNumber = handlePhoneNumberforSignUp(requestingEmail);
      const fullPhoneNumber = `${countryCode}${phoneNumber}`;

      const apiCall = _isEmail
        ? await sendPasswordResetEmail(requestingEmail)
        : await sendPasswordResetPhone(fullPhoneNumber);

      if (apiCall?.error) {
        console.log("forgot password error", apiCall.error);
        toast.show(apiCall.error.message, {
          type: "danger",
        });
      } else {
        await navigateToOtpScreen(
          _isEmail,
          _isEmail ? requestingEmail : fullPhoneNumber
        );
      }
    } else {
      if (requestingEmail.length > 0) {
        toast.show("Invalid Email or Phone Number!", {
          type: "danger",
        });
        setIsEmailFieldEmpty(false);
      } else {
        toast.show("Please enter your Email or Phone Number!", {
          type: "danger",
        });
        setIsEmailFieldEmpty(true);
      }
    }
  };

  const {
    container,
    gradientView,
    innerGradientView,
    topGradientView,
    heading,
    signUpText,
    subHeading,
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
            No worries! We will send you a verification code.
          </Text>
        </View>
        <View
          style={{
            flex: 5,
          }}
        >
          <View>
            <DTextInput
              placeholder="Phone number or Email"
              placeholderTextColor={Colors.primary600}
              value={requestingEmail}
              onChangeText={setRequestingEmail}
              isFieldEmpty={isEmailFieldEmpty}
              textContentType="emailAddress"
            />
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
          <View>
            <DButton
              title="Request Code"
              onPress={() => inPressRequestCode()}
              isPrimary
            />
            <Text style={signUpText} onPress={navigateToLogIn}>
              Back to Log In
            </Text>
          </View>
        </View>
      </View>
    </View>
  );
};

export default RequestCodeScreen;
