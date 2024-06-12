import { AuthStackScreenProps, ScreenNames } from "../../../../navigationTypes";
import { Image, Text, View } from "react-native";
import React, { FC, useState } from "react";

import { Colors } from "../../../../../globalStyles";
import DButton from "../../../ui/atoms/DButton";
import DTextInput from "../../../ui/atoms/DTextInput";
import SocialLoginSection from "../../../ui/molecules/SocialLoginSection";
import styles from "./styles";
import { useNavigation } from "@react-navigation/native";

const LogInScreen: FC = () => {
  const navigation =
    useNavigation<
      AuthStackScreenProps<ScreenNames.LogInScreen>["navigation"]
    >();

  const [passwordVisibility, setPasswordVisibility] = useState<boolean>(true);
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");

  const onPressVisibleIcon = () => {
    setPasswordVisibility(!passwordVisibility);
  };

  const navigateToSignUpScreen = () => {
    navigation.navigate(ScreenNames.SignUpScreen);
  };

  const navigateToForgetPasswordSection = () => {
    navigation.navigate(ScreenNames.RequestCodeScreen, {
      selectedEmail: email ? email : "",
    });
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
        <View style={{ flex: 6 }}>
          <Text style={heading}>Log In to Everfound</Text>
          <View style={socialLoginSection}>
            <SocialLoginSection />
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
              placeholder="Phone number or Email"
              placeholderTextColor={Colors.primary600}
              onChangeText={(text) => setEmail(text)}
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
            />
          </View>
        </View>
        <View style={{ marginTop: 40, flex: 2, bottom: 0 }}>
          <View>
            <DButton title="Log In" isPrimary />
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
      </View>
    </View>
  );
};

export default LogInScreen;
