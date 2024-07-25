import AsyncStorage from "@react-native-async-storage/async-storage";
import { supabase } from "../../api/Supabase";

//-----------------Insert Functions-------------------//

export const uploadProfilePicture = async (image: string) => {
  const getUserToken = await AsyncStorage.getItem("user_token");
  const { data, error } = await supabase
    .from("profile_pictures")
    .insert({
      blobUrl: image,
      profileId: getUserToken,
    })
    .select();

  return { data, error };
};

//-----------------Get Functions-------------------//

//-----------------Update Functions-------------------//

export const updateRole = async (value: string) => {
  const getUserToken = await AsyncStorage.getItem("user_token");
  const { data, error } = await supabase
    .from("profiles")
    .update({ matchPref: value })
    .eq("id", getUserToken)
    .select();

  return { data, error };
};

export const updateFirstName = async (value: string) => {
  const getUserToken = await AsyncStorage.getItem("user_token");
  const { data, error } = await supabase
    .from("profiles")
    .update({ firstName: value })
    .eq("id", getUserToken)
    .select();

  return { data, error };
};

export const updateLastName = async (value: string) => {
  const getUserToken = await AsyncStorage.getItem("user_token");
  const { data, error } = await supabase
    .from("profiles")
    .update({ lastName: value })
    .eq("id", getUserToken)
    .select();

  return { data, error };
};

export const updateDisplayName = async (value: string) => {
  const getUserToken = await AsyncStorage.getItem("user_token");
  const { data, error } = await supabase
    .from("profiles")
    .update({ displayName: value })
    .eq("id", getUserToken)
    .select();

  return { data, error };
};

export const updateGender = async (value: string) => {
  const getUserToken = await AsyncStorage.getItem("user_token");
  const { data, error } = await supabase
    .from("profiles")
    .update({ gender: value })
    .eq("id", getUserToken)
    .select();

  return { data, error };
};

export const updateGenderPref = async (value: string) => {
  const getUserToken = await AsyncStorage.getItem("user_token");
  const { data, error } = await supabase
    .from("profiles")
    .update({ genderPref: value })
    .eq("id", getUserToken)
    .select();

  return { data, error };
};

export const updateBirthDate = async (value: string) => {
  const getUserToken = await AsyncStorage.getItem("user_token");
  const { data, error } = await supabase
    .from("profiles")
    .update({ dateOfBirth: value })
    .eq("id", getUserToken)
    .select();

  return { data, error };
};

export const updateEducation = async (value: string) => {
  const getUserToken = await AsyncStorage.getItem("user_token");
  const { data, error } = await supabase
    .from("profiles")
    .update({ education: value })
    .eq("id", getUserToken)
    .select();

  return { data, error };
};

export const updateCareer = async (value: string) => {
  const getUserToken = await AsyncStorage.getItem("user_token");
  const { data, error } = await supabase
    .from("profiles")
    .update({ career: value })
    .eq("id", getUserToken)
    .select();

  return { data, error };
};

export const updateLatitude = async (value: number) => {
  const getUserToken = await AsyncStorage.getItem("user_token");
  const { data, error } = await supabase
    .from("profiles")
    .update({ latitude: value })
    .eq("id", getUserToken)
    .select();

  return { data, error };
};

export const updateLongitude = async (value: number) => {
  const getUserToken = await AsyncStorage.getItem("user_token");
  const { data, error } = await supabase
    .from("profiles")
    .update({ longitude: value })
    .eq("id", getUserToken)
    .select();

  return { data, error };
};

export const updateReligion = async (value: string) => {
  const getUserToken = await AsyncStorage.getItem("user_token");
  const { data, error } = await supabase
    .from("profiles")
    .update({ religion: value })
    .eq("id", getUserToken)
    .select();

  return { data, error };
};

export const updateReligionPref = async (value: string) => {
  const getUserToken = await AsyncStorage.getItem("user_token");
  const { data, error } = await supabase
    .from("profiles")
    .update({ religionPref: value })
    .eq("id", getUserToken)
    .select();

  return { data, error };
};
