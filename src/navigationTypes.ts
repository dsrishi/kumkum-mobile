import {
  ChatRoom,
  CoordinateType,
  FilteredValues,
  HoroscopePersonDetailsType,
  MainProfileType,
  MatchProfileDataType,
  ProfilePictureType,
  QuestionType,
} from "./dataTypes";

import { NativeStackScreenProps } from "@react-navigation/native-stack/lib/typescript/src/types";

export enum ScreenNames {
  SplashScreen = "SplashScreen",
  GetStartScreen = "GetStartScreen",
  LogInScreen = "LogInScreen",
  SignUpScreen = "SignUpScreen",
  RequestCodeScreen = "RequestCodeScreen",
  EnterOtpScreen = "EnterOtpScreen",
  ResetPasswordScreen = "ResetPasswordScreen",
  SelectEmailScreen = "SelectEmailScreen",
  VerifyEmailScreen = "VerifyEmailScreen",
  VerifyEditEmailScreen = "VerifyEditEmailScreen",
  SelectNumberScreen = "SelectNumberScreen",
  VerifyPhoneScreen = "VerifyPhoneScreen",
  VerifyEditPhoneScreen = "VerifyEditPhoneScreen",
  SummaryScreen = "SummaryScreen",
  SelectRoleScreen = "SelectRoleScreen",
  ShareLocationScreen = "ShareLocationScreen",
  ProfileNameScreen = "ProfileNameScreen",
  GenderSelectionScreen = "GenderSelectionScreen",
  GenderPreferenceScreen = "GenderPreferenceScreen",
  BirthDayScreen = "BirthDayScreen",
  ProfilePictureMainScreen = "ProfilePictureMainScreen",
  ProfilePictureUploadScreen = "ProfilePictureUploadScreen",
  EducationScreen = "EducationScreen",
  CareerScreen = "CareerScreen",
  SelectReligionScreen = "SelectReligionScreen",
  PreferedReligionScreen = "PreferedReligionScreen",
  HoroscopeMainScreen = "HoroscopeMainScreen",
  HoroscopeDetailsScreen = "HoroscopeDetailsScreen",
  HoroscopeScreen = "HoroscopeScreen",
  ProfileModelHoroscopeScreen = "ProfileModelHoroscopeScreen",
  SelectHeightScreen = "SelectHeightScreen",
  QuickPicksScreen = "QuickPicksScreen",
  FavouriteScreen = "FavouriteScreen",
  BioScreen = "BioScreen",
  ConfirmBioScreen = "ConfirmBioScreen",
  BioShareDetailsScreen = "BioShareDetailsScreen",
  MainProfileScreen = "MainProfileScreen",
  EditProfileScreen = "EditProfileScreen",
  SuggestionsScreen = "SuggestionsScreen",
  ProfileDetailsScreen = "ProfileDetailsScreen",
  MatchScreen = "MatchScreen",
  ProfileHoroscopeScreen = "ProfileHoroscopeScreen",
  ChatMainScreen = "ChatMainScreen",
  ChatScreen = "ChatScreen",
  ChatSettingsScreen = "ChatSettingsScreen",
  SettingsScreen = "SettingsScreen",
  AccountSettingsScreen = "AccountSettingsScreen",
  ChangePasswordScreen = "ChangePasswordScreen",
  MatchMainScreen = "MatchMainScreen",
  PremiumScreen = "PremiumScreen",
  FiltersScreen = "FiltersScreen",
  NotificationScreen = "NotificationScreen",
  MediaGalleryScreen = "MediaGalleryScreen",
}

//Stack Parameter Lists

export type AuthStackParamList = {
  [ScreenNames.SplashScreen]: undefined;
  [ScreenNames.GetStartScreen]: undefined;
  [ScreenNames.LogInScreen]: undefined;
  [ScreenNames.SignUpScreen]: undefined;
  [ScreenNames.RequestCodeScreen]:
    | {
        selectedEmail: string | undefined;
      }
    | undefined;
  [ScreenNames.EnterOtpScreen]:
    | {
        requestedEmail: string | undefined;
      }
    | undefined;
  [ScreenNames.ResetPasswordScreen]: undefined;
  [ScreenNames.SelectEmailScreen]:
    | {
        enteredEmail: string | undefined;
        disabled?: boolean | undefined;
      }
    | undefined;
  [ScreenNames.SelectNumberScreen]:
    | {
        enteredEmail: string | undefined;
        disabled?: boolean | undefined;
      }
    | undefined;
  [ScreenNames.MainProfileScreen]: undefined;
  [ScreenNames.SuggestionsScreen]: undefined;
  [ScreenNames.SummaryScreen]: undefined;
  [ScreenNames.VerifyPhoneScreen]:
    | {
        selectedNumber: string | undefined;
        disabled?: boolean | undefined;
      }
    | undefined;

  //Sign up continuation
  [ScreenNames.SelectRoleScreen]: undefined;
  [ScreenNames.ShareLocationScreen]: undefined;
  [ScreenNames.ProfileNameScreen]: undefined;
  [ScreenNames.GenderSelectionScreen]: undefined;
  [ScreenNames.GenderPreferenceScreen]: undefined;
  [ScreenNames.BirthDayScreen]: undefined;
  [ScreenNames.ProfilePictureMainScreen]: undefined;
  [ScreenNames.ProfilePictureUploadScreen]:
    | {
        imageUri: string | undefined;
        imageName: string | undefined;
        imageType: string | undefined;
        imageData: string | undefined | null;
      }
    | undefined;
  [ScreenNames.EducationScreen]: undefined;
  [ScreenNames.CareerScreen]: undefined;
  [ScreenNames.SelectReligionScreen]: undefined;
  [ScreenNames.PreferedReligionScreen]:
    | {
        selectedReligion: string | undefined;
      }
    | undefined;
  [ScreenNames.HoroscopeMainScreen]: undefined;
  [ScreenNames.HoroscopeDetailsScreen]: undefined;
  [ScreenNames.SelectHeightScreen]: undefined;
  [ScreenNames.QuickPicksScreen]: undefined;
  [ScreenNames.FavouriteScreen]:
    | {
        favoritesData: QuestionType[] | undefined;
      }
    | undefined;
  [ScreenNames.ConfirmBioScreen]: undefined;
  [ScreenNames.BioShareDetailsScreen]: undefined;
  [ScreenNames.NotificationScreen]: undefined;
};

export type VerificationStackParamList = {
  [ScreenNames.SignUpScreen]: undefined;
  [ScreenNames.SelectEmailScreen]:
    | {
        enteredEmail: string | undefined;
        disabled?: boolean | undefined;
      }
    | undefined;
  [ScreenNames.VerifyEmailScreen]:
    | {
        selectedEmail: string | undefined;
        disabled?: boolean | undefined;
      }
    | undefined;
  [ScreenNames.SelectNumberScreen]:
    | {
        enteredEmail: string | undefined;
        disabled?: boolean | undefined;
      }
    | undefined;
  [ScreenNames.VerifyPhoneScreen]:
    | {
        selectedNumber: string | undefined;
        disabled?: boolean | undefined;
      }
    | undefined;
  [ScreenNames.SummaryScreen]: undefined;
};

export type CreateProfileStackParamList = {
  [ScreenNames.ProfileModelHoroscopeScreen]: undefined;
  [ScreenNames.LogInScreen]: undefined;
  [ScreenNames.SignUpScreen]: undefined;
  [ScreenNames.SummaryScreen]: undefined;
  [ScreenNames.SelectRoleScreen]: undefined;
  [ScreenNames.ShareLocationScreen]: undefined;
  [ScreenNames.ProfileNameScreen]: undefined;
  [ScreenNames.GenderSelectionScreen]: undefined;
  [ScreenNames.GenderPreferenceScreen]: undefined;
  [ScreenNames.BirthDayScreen]: undefined;
  [ScreenNames.ProfilePictureMainScreen]: undefined;
  [ScreenNames.ProfilePictureUploadScreen]:
    | {
        imageUri: string | undefined;
        imageName: string | undefined;
        imageType: string | undefined;
        imageData: string | undefined | null;
      }
    | undefined;
  [ScreenNames.EducationScreen]: undefined;
  [ScreenNames.CareerScreen]: undefined;
  [ScreenNames.SelectReligionScreen]: undefined;
  [ScreenNames.PreferedReligionScreen]:
    | {
        selectedReligion: string | undefined;
      }
    | undefined;
  [ScreenNames.HoroscopeMainScreen]: undefined;
  [ScreenNames.HoroscopeDetailsScreen]: undefined;
  [ScreenNames.HoroscopeScreen]:
    | {
        coordinates: CoordinateType | undefined;
        birthDateAndTime: string | undefined;
        location: string | undefined;
      }
    | undefined;
  [ScreenNames.SelectHeightScreen]: undefined;
  [ScreenNames.VerifyEditEmailScreen]:
    | {
        selectedEmail: string | undefined;
      }
    | undefined;
  [ScreenNames.VerifyEditPhoneScreen]:
    | {
        selectedNumber: string | undefined;
      }
    | undefined;
  [ScreenNames.QuickPicksScreen]: undefined;
  [ScreenNames.FavouriteScreen]:
    | {
        favoritesData: QuestionType[] | undefined;
      }
    | undefined;
  [ScreenNames.ConfirmBioScreen]: undefined;
  [ScreenNames.BioShareDetailsScreen]: undefined;
  [ScreenNames.MainProfileScreen]: undefined;
  [ScreenNames.EditProfileScreen]: undefined;
  [ScreenNames.SuggestionsScreen]: undefined;
  [ScreenNames.SettingsScreen]: undefined;
  [ScreenNames.AccountSettingsScreen]:
    | {
        isUnmatched: boolean;
        blocked: boolean | undefined;
      }
    | undefined;
  [ScreenNames.ChangePasswordScreen]:
    | {
        email: string | undefined;
        phone: string | undefined;
      }
    | undefined;
  [ScreenNames.NotificationScreen]: undefined;
};

export type BottomNavigationStackParamList = {
  [ScreenNames.MediaGalleryScreen]:
    | {
        chatId: string | undefined;
        partnerId: string | undefined;
        patnerName: string | undefined;
      }
    | undefined;
  [ScreenNames.LogInScreen]: undefined;
  [ScreenNames.MainProfileScreen]: undefined;
  [ScreenNames.SuggestionsScreen]: undefined;
  [ScreenNames.ProfileDetailsScreen]:
    | {
        profileImages: ProfilePictureType[] | undefined;
        profileData: MatchProfileDataType | undefined;
        boyDetails: HoroscopePersonDetailsType | undefined;
        girlDetails: HoroscopePersonDetailsType | undefined;
      }
    | undefined;
  [ScreenNames.MatchScreen]:
    | {
        partnerId: string | undefined;
        percentage: number | undefined;
      }
    | undefined;
  [ScreenNames.ProfileHoroscopeScreen]:
    | {
        boyDetails: HoroscopePersonDetailsType | undefined;
        girlDetails: HoroscopePersonDetailsType | undefined;
      }
    | undefined;
  [ScreenNames.ChatMainScreen]: undefined;
  [ScreenNames.ChatScreen]:
    | {
        chatRoomDetails: ChatRoom | undefined;
        userId: string | undefined;
      }
    | undefined;
  [ScreenNames.ChatSettingsScreen]:
    | {
        chatDetails: ChatRoom | undefined;
        unmatched: boolean | undefined;
        isBlocked: boolean | undefined;
      }
    | undefined;
  [ScreenNames.MatchMainScreen]: undefined;
  [ScreenNames.PremiumScreen]: undefined;
  [ScreenNames.FiltersScreen]:
    | {
        location: string | undefined;
        filteredValues: FilteredValues | undefined;
      }
    | undefined;

  //Sign up continuation
  [ScreenNames.SelectRoleScreen]: undefined;
  [ScreenNames.ShareLocationScreen]: undefined;
  [ScreenNames.ProfileNameScreen]: undefined;
  [ScreenNames.GenderSelectionScreen]: undefined;
  [ScreenNames.GenderPreferenceScreen]: undefined;
  [ScreenNames.BirthDayScreen]: undefined;
  [ScreenNames.ProfilePictureMainScreen]: undefined;
  [ScreenNames.ProfilePictureUploadScreen]:
    | {
        imageUri: string | undefined;
        imageName: string | undefined;
        imageType: string | undefined;
        imageData: string | undefined | null;
      }
    | undefined;
  [ScreenNames.EducationScreen]: undefined;
  [ScreenNames.CareerScreen]: undefined;
  [ScreenNames.SelectReligionScreen]: undefined;
  [ScreenNames.PreferedReligionScreen]:
    | {
        selectedReligion: string | undefined;
      }
    | undefined;
  [ScreenNames.HoroscopeMainScreen]: undefined;
  [ScreenNames.HoroscopeDetailsScreen]: undefined;
  [ScreenNames.SelectHeightScreen]: undefined;
  [ScreenNames.QuickPicksScreen]: undefined;
  [ScreenNames.FavouriteScreen]:
    | {
        favoritesData: QuestionType[] | undefined;
      }
    | undefined;
  [ScreenNames.ConfirmBioScreen]: undefined;
  [ScreenNames.BioShareDetailsScreen]: undefined;
  [ScreenNames.MainProfileScreen]: undefined;
};

//Screen Props

export type AuthStackScreenProps<T extends keyof AuthStackParamList> =
  NativeStackScreenProps<AuthStackParamList, T>;

export type VerificationScreenProps<
  T extends keyof VerificationStackParamList,
> = NativeStackScreenProps<VerificationStackParamList, T>;

export type CreateProfileScreenProps<
  T extends keyof CreateProfileStackParamList,
> = NativeStackScreenProps<CreateProfileStackParamList, T>;

export type BottomNavigationScreenProps<
  T extends keyof BottomNavigationStackParamList,
> = NativeStackScreenProps<BottomNavigationStackParamList, T>;
