export type QuestionType = {
  question: string;
  options: string[];
  isEnablePreferNotToSay: boolean;
  multipleSelection: boolean;
};

export type LocationType = {
  coords: coordsType;
  timestamp: number;
};

export type coordsType = {
  latitude: number;
  longitude: number;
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
  profile: ProfileDataType;
};

export type ProfileDataType = {
  id: string;
  gender: string;
  bio: string;
  latitude: number;
  longitude: number;
  dateOfBirth: string;
};

export type CoordinateType = {
  lat: number;
  lng: number;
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
  latitude: string;
  longitude: string;
  lagnaChartSVG: string;
  navamsaChartSVG: string;
  birthDetails: BirthDetailsType;
  planetPositions: PlanetPositionsType;
};

export type PlanetPositionsType = {
  planet_position: PlanetPositionDataType[];
};

export type PlanetPositionDataType = {
  id: string;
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
  latitude: number;
  longitude: number;
  height: number;
  genderPref: string;
  religionPref: string;
};

export type ProfilePictureType = {
  id: string;
  blobUrl: string;
  ProfileId: boolean;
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
