import "react-native-devsettings";

import React, { FC, useEffect } from "react";
import {
  getFcmToken,
  remoteMessageListener,
} from "./src/helpers/NotificationsHelper/NotificationsHelper";

import { ApolloProvider } from "@apollo/client";
import BioShareDetailsScreen from "./src/components/pages/Profile/BioScreen/BioShareDetailsScreen";
import BirthDayScreen from "./src/components/pages/Profile/BirthDayScreen";
import CareerScreen from "./src/components/pages/Profile/CareerScreen";
import ChatMainScreen from "./src/components/pages/Chat/ChatMainScreen";
import ChatScreen from "./src/components/pages/Chat/ChatScreen";
import ChatSettingsScreen from "./src/components/pages/Chat/ChatSettingsScreen";
import ConfirmBioScreen from "./src/components/pages/Profile/BioScreen/ConfirmBioScreen";
import EditProfileScreen from "./src/components/pages/Profile/EditProfileScreen";
import EducationScreen from "./src/components/pages/Profile/EducationScreen";
import EnterOtpScreen from "./src/components/pages/Auth/ForgotPassword/EnterOtpScreen";
import FavouriteScreen from "./src/components/pages/Profile/FavouriteScreen";
import FiltersScreen from "./src/components/pages/FiltersScreen";
import GenderPreferenceScreen from "./src/components/pages/Profile/GenderPreferenceScreen";
import GenderSelectionScreen from "./src/components/pages/Profile/GenderSelectionScreen";
import GetStartScreen from "./src/components/pages/GetStartScreen";
import HoroscopeDetailsScreen from "./src/components/pages/Profile/HoroscopeScreen/HoroscopeDetailsScreen";
import HoroscopeMainScreen from "./src/components/pages/Profile/HoroscopeScreen/HoroscopeMainScreen";
import HoroscopeScreen from "./src/components/pages/Profile/HoroscopeScreen/HoroscopeScreen";
import LogInScreen from "./src/components/pages/Auth/LogInScreen";
import MainProfileScreen from "./src/components/pages/Profile/MainProfile";
import MatchMainScreen from "./src/components/pages/MatchListScreen/MatchListMainScreen";
import MatchScreen from "./src/components/pages/MatchScreen";
import { NavigationContainer } from "@react-navigation/native";
import { PaperProvider } from "react-native-paper";
import PreferedReligionScreen from "./src/components/pages/Profile/ReligionScreen/PreferedReligionScreen";
import PremiumScreen from "./src/components/pages/PremiumScreen";
import ProfileDetailsScreen from "./src/components/pages/ProfileDetailsScreen";
import ProfileHoroscopeScreen from "./src/components/pages/ProfileHoroscopeScreen";
import ProfileNameScreen from "./src/components/pages/Profile/ProfileNameScreen";
import ProfilePictureMainScreen from "./src/components/pages/Profile/ProfilePicture/ProfilePictureMainScreen";
import ProfilePictureUploadScreen from "./src/components/pages/Profile/ProfilePicture/ProfilePictureUploadScreen";
import QuickPicksScreen from "./src/components/pages/Profile/QuickPicksScreen";
import RequestCodeScreen from "./src/components/pages/Auth/ForgotPassword/RequestCodeScreen";
import ResetPasswordScreen from "./src/components/pages/Auth/ForgotPassword/ResetPasswordScreen";
import { SafeAreaProvider } from "react-native-safe-area-context";
import SelectEmailScreen from "./src/components/pages/Verification/EmailVerification/SelectEmailScreen";
import SelectHeightScreen from "./src/components/pages/Profile/HeightScreen";
import SelectNumberScreen from "./src/components/pages/Verification/PhoneNumberVerification/SelectNumberScreen";
import SelectReligionScreen from "./src/components/pages/Profile/ReligionScreen/SelectReligionScreen";
import SelectRoleScreen from "./src/components/pages/Profile/SelectRoleScreen";
import SettingsScreen from "./src/components/pages/SettingsScreen";
import ShareLocationScreen from "./src/components/pages/Profile/ShareLocationScreen";
import SignUpScreen from "./src/components/pages/Auth/SignUpScreen";
import SplashScreen from "./src/components/pages/SplashScreen";
import SuggestionsScreen from "./src/components/pages/SuggestionsScreen";
import SummaryScreen from "./src/components/pages/SummaryScreen";
import { ToastProvider } from "react-native-toast-notifications";
import VerifyEditEmailScreen from "./src/components/ui/molecules/EditProfileModal/VerifyEditEmailScreen";
import VerifyEditPhoneScreen from "./src/components/ui/molecules/EditProfileModal/VerifyEditPhoneScreen";
import VerifyEmailScreen from "./src/components/pages/Verification/EmailVerification/VerifyEmailScreen";
import VerifyPhoneScreen from "./src/components/pages/Verification/PhoneNumberVerification/VerifyPhoneScreen";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { gqlClient } from "./src/api/ApolloClient";
import { supabase } from "./src/api/Supabase";
import AccountSettingsScreen from "./src/components/pages/AccountSettingsScreen";
import ChangePasswordScreen from "./src/components/pages/ChangePasswordScreen";
import { GlobalProvider } from "./src/context/globalStore";
import ProfileModelHoroscopeScreen from "./src/components/pages/Profile/HoroscopeScreen/ProfileModelHoroscopeScreen";
import NotificationScreen from "./src/components/pages/NotificationScreen";
import { enableScreens } from "react-native-screens";
import MediaGalleryScreen from "./src/components/pages/MediaGalleryScreen";
import BottomBarScreen from "./src/components/pages/BottomBarScreen";
import OTPVerificationScreen from "./src/components/pages/OTPVerificationScreen";
import ChangeAccountScreen from "./src/components/pages/ChangeAccountScreen";
enableScreens();
const Stack = createNativeStackNavigator();

const App: FC = () => {
  useEffect(() => {
    getFcmToken();
    remoteMessageListener();
  }, []);
  return (
    <GlobalProvider>
      <ApolloProvider client={gqlClient}>
        <SafeAreaProvider>
          <PaperProvider>
            <ToastProvider
              placement="top"
              duration={3000}
              animationType="slide-in"
              animationDuration={250}
              dangerColor="red"
              swipeEnabled={true}
            >
              <NavigationContainer>
                <Stack.Navigator
                  screenOptions={{
                    headerShown: false,
                    animation: "none",
                    animationDuration: 3000,
                  }}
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
                    options={{ headerShown: false, gestureEnabled: false }}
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
                  <Stack.Screen
                    name="SelectRoleScreen"
                    component={SelectRoleScreen}
                    options={{ headerShown: false, gestureEnabled: false }}
                  />
                  <Stack.Screen
                    name="ShareLocationScreen"
                    component={ShareLocationScreen}
                    options={{ headerShown: false }}
                  />
                  <Stack.Screen
                    name="ProfileNameScreen"
                    component={ProfileNameScreen}
                    options={{ headerShown: false }}
                  />
                  <Stack.Screen
                    name="GenderSelectionScreen"
                    component={GenderSelectionScreen}
                    options={{ headerShown: false }}
                  />
                  <Stack.Screen
                    name="GenderPreferenceScreen"
                    component={GenderPreferenceScreen}
                    options={{ headerShown: false }}
                  />
                  <Stack.Screen
                    name="BirthDayScreen"
                    component={BirthDayScreen}
                    options={{ headerShown: false }}
                  />
                  <Stack.Screen
                    name="ProfilePictureMainScreen"
                    component={ProfilePictureMainScreen}
                    options={{ headerShown: false }}
                  />
                  <Stack.Screen
                    name="ProfilePictureUploadScreen"
                    component={ProfilePictureUploadScreen}
                    options={{ headerShown: false }}
                  />
                  <Stack.Screen
                    name="EducationScreen"
                    component={EducationScreen}
                    options={{ headerShown: false, gestureEnabled: false }}
                  />
                  <Stack.Screen
                    name="CareerScreen"
                    component={CareerScreen}
                    options={{ headerShown: false }}
                  />
                  <Stack.Screen
                    name="SelectReligionScreen"
                    component={SelectReligionScreen}
                    options={{ headerShown: false }}
                  />
                  <Stack.Screen
                    name="PreferedReligionScreen"
                    component={PreferedReligionScreen}
                    options={{ headerShown: false }}
                  />
                  <Stack.Screen
                    name="HoroscopeMainScreen"
                    component={HoroscopeMainScreen}
                    options={{ headerShown: false }}
                  />
                  <Stack.Screen
                    name="ProfileModelHoroscopeScreen"
                    component={ProfileModelHoroscopeScreen}
                    options={{ headerShown: false }}
                  />
                  <Stack.Screen
                    name="HoroscopeDetailsScreen"
                    component={HoroscopeDetailsScreen}
                    options={{ headerShown: false }}
                  />
                  <Stack.Screen
                    name="VerifyEditEmailScreen"
                    component={VerifyEditEmailScreen}
                    options={{ headerShown: false }}
                  />
                  <Stack.Screen
                    name="VerifyEditPhoneScreen"
                    component={VerifyEditPhoneScreen}
                    options={{ headerShown: false }}
                  />
                  <Stack.Screen
                    name="QuickPicksScreen"
                    component={QuickPicksScreen}
                    options={{ headerShown: false, gestureEnabled: false }}
                  />
                  <Stack.Screen
                    name="FavouriteScreen"
                    component={FavouriteScreen}
                    options={{ headerShown: false, gestureEnabled: false }}
                  />
                  <Stack.Screen
                    name="ConfirmBioScreen"
                    component={ConfirmBioScreen}
                    options={{ headerShown: false, gestureEnabled: false }}
                  />
                  <Stack.Screen
                    name="BioShareDetailsScreen"
                    component={BioShareDetailsScreen}
                    options={{ headerShown: false, gestureEnabled: false }}
                  />

                  <Stack.Screen
                    name="HomeScreen"
                    component={BottomBarScreen}
                    options={{ headerShown: false, gestureEnabled: false }}
                  />

                  <Stack.Screen
                    name="MainProfileScreen"
                    component={MainProfileScreen}
                    options={{ headerShown: false, gestureEnabled: false }}
                  />
                  <Stack.Screen
                    name="EditProfileScreen"
                    component={EditProfileScreen}
                    options={{ headerShown: false }}
                  />
                  <Stack.Screen
                    name="SuggestionsScreen"
                    component={SuggestionsScreen}
                    options={{ headerShown: false, gestureEnabled: false }}
                  />
                  <Stack.Screen
                    name="ProfileDetailsScreen"
                    component={ProfileDetailsScreen}
                    options={{ headerShown: false }}
                  />
                  <Stack.Screen
                    name="MatchScreen"
                    component={MatchScreen}
                    options={{ headerShown: false }}
                  />
                  <Stack.Screen
                    name="HoroscopeScreen"
                    component={HoroscopeScreen}
                    options={{ headerShown: false }}
                  />
                  <Stack.Screen
                    name="SelectHeightScreen"
                    component={SelectHeightScreen}
                    options={{ headerShown: false }}
                  />
                  <Stack.Screen
                    name="ProfileHoroscopeScreen"
                    component={ProfileHoroscopeScreen}
                    options={{ headerShown: false }}
                  />
                  <Stack.Screen
                    name="SettingsScreen"
                    component={SettingsScreen}
                    options={{ headerShown: false }}
                  />
                  <Stack.Screen
                    name="AccountSettingsScreen"
                    component={AccountSettingsScreen}
                    options={{ headerShown: false }}
                  />
                  <Stack.Screen
                    name="ChangePasswordScreen"
                    component={ChangePasswordScreen}
                    options={{ headerShown: false }}
                  />
                  <Stack.Screen
                    name="ChatMainScreen"
                    component={ChatMainScreen}
                    options={{ headerShown: false }}
                  />
                  <Stack.Screen
                    name="ChatScreen"
                    component={ChatScreen}
                    options={{ headerShown: false }}
                  />
                  <Stack.Screen
                    name="ChatSettingsScreen"
                    component={ChatSettingsScreen}
                    options={{ headerShown: false }}
                  />
                  <Stack.Screen
                    name="MatchMainScreen"
                    component={MatchMainScreen}
                    options={{ headerShown: false }}
                  />
                  <Stack.Screen
                    name="PremiumScreen"
                    component={PremiumScreen}
                    options={{ headerShown: false }}
                  />
                  <Stack.Screen
                    name="FiltersScreen"
                    component={FiltersScreen}
                    options={{ headerShown: false }}
                  />
                  <Stack.Screen
                    name="NotificationScreen"
                    component={NotificationScreen}
                    options={{ headerShown: false }}
                  />

                  <Stack.Screen
                    name="MediaGalleryScreen"
                    component={MediaGalleryScreen}
                    options={{ headerShown: false }}
                  />

                  <Stack.Screen
                    name="OTPVerificationScreen"
                    component={OTPVerificationScreen}
                    options={{ headerShown: false }}
                  />

                  <Stack.Screen
                    name="ChangeAccountScreen"
                    component={ChangeAccountScreen}
                    options={{ headerShown: false }}
                  />
                </Stack.Navigator>
              </NavigationContainer>
            </ToastProvider>
          </PaperProvider>
        </SafeAreaProvider>
      </ApolloProvider>
    </GlobalProvider>
  );
};

export default App;
