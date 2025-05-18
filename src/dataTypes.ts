export type QuestionType = {
  question: QuestionTextType;
  options: OptionType[];
  isEnablePreferNotToSay: boolean;
  multipleSelection: boolean;
};

export type QuestionTextType = {
  id: string;
  question: string;
};

export type OptionType = {
  quickPickId: string;
  id: string;
  answer: string;
};

export type QuickPickSelectionType = {
  quickPickId: string;
  quickPickAnswerId: string;
  preferred: boolean;
};

export type LocationType = {
  coords: coordsType;
  timestamp: number;
};

export type coordsType = {
  latitude: number | null;
  longitude: number | null;
  altitude: number;
  accuracy: number;
  altitudeAccuracy: number;
  heading: number;
  speed: number;
};

export type MatchProfileResponseType = {
  message: string;
  success: boolean;
  data: MatchProfileDataType[];
};

export type MatchProfileDataType = {
  score: number;
  percentage: number;
  profile: MainProfileType;
  matchPercentage: number;
  lastSeen: Date;
  onlineStatus: boolean;
};

export type CoordinateType = {
  lat: number | null;
  lng: number | null;
};

export type GooglePlaceDetail = {
  name: string;
  lat: number;
  lng: number;
};

export type GooglePlaceData = {
  description: string;
  place_id: string;
};

export type GenerateHoroscopeResponseType = {
  generateHoroscope: GenerateHoroscopeType;
};

export type GenerateHoroscopeType = {
  message: string;
  data: GenerateHoroscopeDataType;
};

export type GenerateHoroscopeDataType = {
  birthDate: string;
  birthTime: string;
  birthPlace: string;
  firstName: string;
  lastName: string;
  gender: string;
  latitude: string | null;
  longitude: string | null;
  lagnaChartSVG: string;
  navamsaChartSVG: string;
  ayanType: string;
  birthDetails: BirthDetailsType;
  planetPositions: PlanetPositionsType;
};

export type GenerateMatchHoroscopeType = {
  message: string;
  data: GenerateMatchHoroscopeDataType;
};

export type GenerateMatchHoroscopeDataType = {
  commonDetails: CommonDetailsType;
  boySVG: string;
  girlSVG: string;
  horoscopeMatch: HoroscopeMatchType;
};

export type HoroscopeMatchType = {
  girl_info: personInfoType;
  boy_info: personInfoType;
  maximum_points: number;
  total_points: number;
  matches: MatchesType[];
  message: MessageType;
};

export type personInfoType = {
  koot: KootType;
  nakshatra: NakshatraType;
  rasi: ChandraRasiType;
};

export type KootType = {
  varna: string;
  vasya: string;
  tara: string;
  yoni: string;
  graha_maitri: string;
  gana: string;
  bhakoot: string;
  nadi: string;
};

export type MatchesType = {
  name: string;
  points: number;
  description: string;
  has_porutham: boolean;
  porutham_status: string;
};

export type MessageType = {
  type: string;
  description: string;
};

export type CommonDetailsType = {
  boyBirthDate: string;
  girlAge: number;
  girlBirthDate: string;
  boyAge: number;
  girlGender?: string;
  boyGender?: string;
};

export type HoroscopePersonDetailsType = {
  latitude: string | null;
  longitude: string | null;
  birthDateTime: string;
  birthPlace: string;
  gender?: string;
};

export type PlanetPositionsType = {
  planet_position: PlanetPositionDataType[];
};

export type PlanetPositionDataType = {
  id: string;
  name: string;
  rasi: ChandraRasiType;
  position: number;
  degree: number;
};

export type BirthDetailsType = {
  nakshatra: NakshatraType;
  chandra_rasi: ChandraRasiType;
  soorya_rasi: SooryaRasiType;
  zodiac: ZodiacType;
  additional_info: AdditionalInfoType;
};

export type NakshatraType = {
  id: string;
  name: string;
  lord: LordType;
  pada: string;
};

export type LordType = {
  id: string;
  name: string;
  vedic_name: string;
};

export type ChandraRasiType = {
  id: string;
  name: string;
  lord: LordType;
};

export type SooryaRasiType = {
  id: string;
  name: string;
  lord: LordType;
};

export type ZodiacType = {
  id: string;
  name: string;
};

export type AdditionalInfoType = {
  animal_sign: string;
  best_direction: string;
  birth_stone: string;
  color: string;
  deity: string;
  enemy_yoni: string;
  ganam: string;
  gender: string;
  nadi: string;
  planet: string;
  syllables: string;
  symbol: string;
};

export type MainProfileType = {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  displayName: string;
  gender: string;
  matchPref: string;
  dateOfBirth: string;
  education: string;
  career: string;
  religion: string;
  bio: string;
  latitude: number | null;
  longitude: number | null;
  height: number;
  genderPref: string;
  religionPref: string;
  birthPlace: string;
  dateOfBirthVisible: boolean;
  horoscopePref: string;
  profilePercentage: number;
  percentage?: number;
  isImageBlur?: boolean;
  onlineStatus?: boolean;
  blockReason?: string;
  currentScreen?: string;
  lastSeen?: Date;
  fcm_token?: string;
  premium?: boolean;
  swipeLimit?: number;
  deleted?: boolean;
  profilePictures?: ProfilePictureType[];
  countryCode?: string;
  phoneNumber?: string;
};

export type ProfilePictureType = {
  id: string;
  blobUrl: string;

};

export enum NotificationType {
  NewMessage = "NewMessage",
  MatchOnline = "MatchOnline",
  NewProfileView = "NewProfileView",
  NewMatch = "NewMatch",
  DailySuggestionUpdate = "DailySuggestionUpdate",
  MembershipOffer = "MembershipOffer",
}

//Notification Type
export type NotificationDataType = {
  id: string;
  body: string;
  type: NotificationType;
  read: boolean;
  createdBy: string | null;
  updatedBy: string | null;
  createdOn: string;
  updatedOn: string;
  user_id: string;
};

export type ProfileQuickPickType = {
  id: string;
  ProfileId: string;
  quickPickId: string;
  quickPickAnswerId: string;
  preferred: boolean;
  quick_picks: QuickPickType;
  quick_pick_answers: QuickPickAnswerType | QuickPickAnswerType[];
};

export interface QuickPickType {
  id: string;
  question: string;
}

export interface QuickPickAnswerType {
  id: string;
  quickPickId: string;
  answer: string;
}
export type ReqUserInfo = {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
};

export type Chat = {
  id: String;
  lastMessage: String;
  isBlocked: Boolean;
};

export type ChatResponseDTO = {
  success: Boolean;
  message: String;
  data: ChatRoom[];
};

export type ChatProfilePictureType = {
  blobUrl: String;
};

export type PartnerType = {
  displayName: String;
  firstName: String;
  id: String;
  lastName: String;
  profile_pictures: ChatProfilePictureType[];
  deleted: boolean;
  onlineStatus: boolean;
  lastSeen: Date;
};

export type ChatRoom = {
  chat: Chat;
  chatId: String;
  partner: PartnerType;
  profileId: String;
};

export type ChatMessage = {
  chatId: string;
  createdBy: string;
  createdOn: string;
  id: string;
  isRead: boolean;
  message: string;
  profileId: string;
  timestamp: string;
  updatedBy: string;
  updatedOn: string;
};

export type FilteredValues = {
  filterDistance: number | null;
  filterMaxAge: number | null;
  filterMaxHeight: number | null;
  filterMinAge: number | null;
  filterMinHeight: number | null;
  filterReligion: string | null;
  filterEducation: string | null;
  filterCareer: string | null;
};

export type UnreadCountsType = {
  chat_id: string;
  unread_count: number;
};

export type LastMessageDataType = {
  chatId: string;
  lastMessage: string;
  lastMessageTime: string;
};

export type textContentType =
  | "none"
  | "URL"
  | "addressCity"
  | "addressCityAndState"
  | "addressState"
  | "countryName"
  | "creditCardNumber"
  | "emailAddress"
  | "familyName"
  | "fullStreetAddress"
  | "givenName"
  | "jobTitle"
  | "location"
  | "middleName"
  | "name"
  | "namePrefix"
  | "nameSuffix"
  | "nickname"
  | "organizationName"
  | "postalCode"
  | "streetAddressLine1"
  | "streetAddressLine2"
  | "sublocality"
  | "telephoneNumber"
  | "username"
  | "password"
  | "newPassword"
  | "oneTimeCode";

export enum Screens {
  SelectRoleScreen = "SelectRoleScreen",
  ShareLocationScreen = "ShareLocationScreen",
  ProfileNameScreen = "ProfileNameScreen",
  GenderSelectionScreen = "GenderSelectionScreen",
  GenderPreferenceScreen = "GenderPreferenceScreen",
  BirthDayScreen = "BirthDayScreen",
  ProfilePictureMainScreen = "ProfilePictureMainScreen",
  EducationScreen = "EducationScreen",
  CareerScreen = "CareerScreen",
  SelectReligionScreen = "SelectReligionScreen",
  PreferedReligionScreen = "PreferedReligionScreen",
  HoroscopeMainScreen = "HoroscopeMainScreen",
  SelectHeightScreen = "SelectHeightScreen",
  QuickPicksScreen = "QuickPicksScreen",
  FavouriteScreen = "FavouriteScreen",
  BioShareDetailsScreen = "BioShareDetailsScreen",
  ConfirmBioScreen = "ConfirmBioScreen",
  MainProfileScreen = "MainProfileScreen",
}

export enum ReportEnum {
  CHILD_SAFETY_CONCERNS = 'CHILD_SAFETY_CONCERNS',
  HARASSMENT_OR_INAPPROPRIATE = 'HARASSMENT_OR_INAPPROPRIATE',
  FAKE_PROFILE_OR_MISREPRESENTATION = 'FAKE_PROFILE_OR_MISREPRESENTATION',
  INTELLECTUAL_PROPERTY_VIOLATION = 'INTELLECTUAL_PROPERTY_VIOLATION',
  SPAM = 'SPAM',
  OTHER = 'OTHER',
}