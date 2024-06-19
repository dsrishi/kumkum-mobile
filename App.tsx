import React, { FC } from "react";

import EnterOtpScreen from "./src/components/pages/Auth/ForgotPassword/EnterOtpScreen";
import GetStartScreen from "./src/components/pages/GetStartScreen";
import LogInScreen from "./src/components/pages/Auth/LogInScreen";
import { NavigationContainer } from "@react-navigation/native";
import RequestCodeScreen from "./src/components/pages/Auth/ForgotPassword/RequestCodeScreen";
import ResetPasswordScreen from "./src/components/pages/Auth/ForgotPassword/ResetPasswordScreen";
import { SafeAreaProvider } from "react-native-safe-area-context";
import SelectEmailScreen from "./src/components/pages/Verification/EmailVerification/SelectEmailScreen";
import SelectNumberScreen from "./src/components/pages/Verification/PhoneNumberVerification/SelectNumberScreen";
import SignUpScreen from "./src/components/pages/Auth/SignUpScreen";
import SplashScreen from "./src/components/pages/SplashScreen";
import SummaryScreen from "./src/components/pages/SummaryScreen";
import VerifyEmailScreen from "./src/components/pages/Verification/EmailVerification/VerifyEmailScreen";
import VerifyPhoneScreen from "./src/components/pages/Verification/PhoneNumberVerification/VerifyPhoneScreen";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

const Stack = createNativeStackNavigator();

const App: FC = () => {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <Stack.Navigator
          screenOptions={{ headerShown: false }}
          initialRouteName="SplashScreen"
        >
          <Stack.Screen
            name="SplashScreen"
            component={SplashScreen}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="GetStartScreen"
            component={GetStartScreen}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="LogInScreen"
            component={LogInScreen}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="SignUpScreen"
            component={SignUpScreen}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="RequestCodeScreen"
            component={RequestCodeScreen}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="EnterOtpScreen"
            component={EnterOtpScreen}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="ResetPasswordScreen"
            component={ResetPasswordScreen}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="SelectEmailScreen"
            component={SelectEmailScreen}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="VerifyEmailScreen"
            component={VerifyEmailScreen}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="SelectNumberScreen"
            component={SelectNumberScreen}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="VerifyPhoneScreen"
            component={VerifyPhoneScreen}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="SummaryScreen"
            component={SummaryScreen}
            options={{ headerShown: false }}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
};

export default App;
