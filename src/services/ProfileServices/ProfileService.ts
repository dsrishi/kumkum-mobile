import AsyncStorage from "@react-native-async-storage/async-storage";
import { decode } from "base64-arraybuffer";
import { nanoid } from "nanoid/non-secure";
import { supabase } from "../../api/Supabase";

//-----------------Insert Functions-------------------//

export const uploadAndGetImageUrls = async (image: string) => {
  const base64Str = image.includes("base64,")
    ? image.substring(image.indexOf("base64,") + "base64,".length)
    : image;
  const res = decode(base64Str);

  const mimeType = image.substring(image.indexOf(":") + 1, image.indexOf(";"));

  if (!(res.byteLength > 0)) {
    console.error("[uploadToSupabase] ArrayBuffer is null");
    return null;
  }

  try {
    const { data, error } = await supabase.storage
      .from("everfound")
      .upload(`${nanoid()}.${mimeType}`, res, {
        contentType: mimeType,
      });

    if (error) {
      console.log("Upload Error:", error);
      return null;
    }

    return { data, error };
  } catch (err) {
    console.error("Exception during upload:", err);
    return null;
  }
};

export const getImageUrl = async (imagePath: string) => {
  const { data } = await supabase.storage
    .from("everfound")
    .getPublicUrl(imagePath);

  return data;
};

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

export const addQuickPicksAndFavorites = async (
  quickPickId: string,
  quickPickAnswerId: string,
  preferred: boolean
) => {
  const getUserToken = await AsyncStorage.getItem("user_token");
  const { data, error } = await supabase
    .from("profile_quick_picks")
    .insert({
      profileId: getUserToken,
      quickPickId: quickPickId,
      quickPickAnswerId: quickPickAnswerId,
      preferred: preferred,
    })
    .select();

  return { data, error };
};

export const addInteraction = async () => {
  const getUserToken = await AsyncStorage.getItem("user_token");
  const { data, error } = await supabase
    .from("interactions")
    .insert({
      createdBy: getUserToken,
      updatedBy: getUserToken,
      createdOn: new Date(),
      updatedOn: new Date(),
      interactionType: 3,
      hasMatchedHoroScope: false,
      userId: getUserToken,
      partnerId: "2709cd1d-c1a4-45b3-a1df-c710f9f122a4",
    })
    .select();

  return { data, error };
};

//-----------------Get Functions-------------------//

export const getProfileData = async () => {
  const getUserToken = await AsyncStorage.getItem("user_token");
  const { data, error } = await supabase
    .from("profiles")
    .select()
    .eq("id", getUserToken);

  return { data, error };
};

export const getProfileDataById = async (id: String) => {
  const { data, error } = await supabase.from("profiles").select().eq("id", id);

  return { data, error };
};

export const getUserBirthDate = async () => {
  const getUserToken = await AsyncStorage.getItem("user_token");
  const { data, error } = await supabase
    .from("profiles")
    .select("dateOfBirth")
    .eq("id", getUserToken);

  return { data, error };
};

export const getUploadedPictures = async () => {
  const getUserToken = await AsyncStorage.getItem("user_token");
  const { data, error } = await supabase
    .from("profile_pictures")
    .select()
    .eq("profileId", getUserToken);

  return { data, error };
};

export const getProfilePictureById = async (id: string) => {
  const { data, error } = await supabase
    .from("profile_pictures")
    .select()
    .eq("profileId", id);

  return { data, error };
};

export const getQuickPicsQuestions = async () => {
  const { data, error } = await supabase.from("quick_picks").select();
  return { data, error };
};

export const getQuickPicsAnswers = async () => {
  const { data, error } = await supabase.from("quick_pick_answers").select();
  return { data, error };
};

export const getFilteredValues = async () => {
  const getUserToken = await AsyncStorage.getItem("user_token");
  const { data, error } = await supabase
    .from("profiles")
    .select(
      "filterMinAge, filterMaxAge, filterMinHeight, filterMaxHeight, filterDistance, filterReligion, filterEducation, filterCareer"
    )
    .eq("id", getUserToken);

  return { data, error };
};

export const getPreferredReligion = async () => {
  const getUserToken = await AsyncStorage.getItem("user_token");
  const { data, error } = await supabase
    .from("profiles")
    .select("religionPref")
    .eq("id", getUserToken);

  return { data, error };
};

export const getProfilePercentage = async () => {
  const getUserToken = await AsyncStorage.getItem("user_token");
  const { data, error } = await supabase
    .from("profiles")
    .select("profilePercentage")
    .eq("id", getUserToken);

  return { data, error };
};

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

export const updateHeight = async (value: number) => {
  const getUserToken = await AsyncStorage.getItem("user_token");
  const { data, error } = await supabase
    .from("profiles")
    .update({ height: value })
    .eq("id", getUserToken)
    .select();

  return { data, error };
};

export const updateBio = async (value: string) => {
  const getUserToken = await AsyncStorage.getItem("user_token");
  const { data, error } = await supabase
    .from("profiles")
    .update({ bio: value })
    .eq("id", getUserToken)
    .select();

  return { data, error };
};

export const updateBirthPlace = async (value: string) => {
  const getUserToken = await AsyncStorage.getItem("user_token");
  const { data, error } = await supabase
    .from("profiles")
    .update({ birthPlace: value })
    .eq("id", getUserToken)
    .select();

  return { data, error };
};

export const updateFilters = async (
  filterMinAge: number | null,
  filterMaxAge: number | null,
  filterMinHeight: number | null,
  filterMaxHeight: number | null,
  filterDistance: number | null,
  filterReligion: string | null,
  filterEducation: string | null,
  filterCareer: string | null
) => {
  const getUserToken = await AsyncStorage.getItem("user_token");
  const { data, error } = await supabase
    .from("profiles")
    .update({
      filterMinAge: filterMinAge,
      filterMaxAge: filterMaxAge,
      filterMinHeight: filterMinHeight,
      filterMaxHeight: filterMaxHeight,
      filterDistance: filterDistance,
      filterReligion: filterReligion,
      filterEducation: filterEducation,
      filterCareer: filterCareer,
    })
    .eq("id", getUserToken)
    .select();

  return { data, error };
};

export const updateProfileCompletePercentage = async (value: number) => {
  const getUserToken = await AsyncStorage.getItem("user_token");
  const { data, error } = await supabase
    .from("profiles")
    .update({ profilePercentage: value })
    .eq("id", getUserToken)
    .select();

  return { data, error };
};
