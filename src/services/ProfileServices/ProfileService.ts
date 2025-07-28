import AsyncStorage from "@react-native-async-storage/async-storage";
import { decode } from "base64-arraybuffer";
import { nanoid } from "nanoid/non-secure";
import { supabase } from "../../api/Supabase";
import { NotificationType, ReportEnum, Screens } from "../../dataTypes";
import { awsRekognition } from "../AWSRekognition/awsRekognition";
import { findBucketFileNameQuery } from "../AWSRekognition/findBucketFileName";

//-----------------Insert Functions-------------------//
// export const uploadAndGetImageUrls = async (image: string) => {
//   const base64Str = image.replace(/^data:image\/\w+;base64,/, "");

//   const res = decode(base64Str);

//   //const mimeType = image.substring(image.indexOf(":") + 1, image.indexOf(";"));
//   const fileType = "png";
//   const prefix = "kumkum";
//   const fileName = `${prefix}-${Date.now()}.${fileType}`;
//   if (!(res.byteLength > 0)) {
//     console.error("[uploadToSupabase] ArrayBuffer is null");
//     return {
//       success: false,
//       message: "ArrayBuffer is null",
//       data: null,
//     };
//   }

//   try {
//     const { data, error } = await supabase.storage
//       .from("kumkum")
//       .upload(fileName, res, {
//         contentType: "image/png",
//         upsert: true,
//       });

//     if (error) {
//       console.log("Upload Error:", error);
//       return {
//         success: false,
//         message: error?.message || "Image validation failed.",
//         data: null,
//       };
//     } else {
//       const objectkey = "stub/" + data?.fullPath;
//       const _res = await awsRekognition("dateapprecognition", objectkey);
//       if (_res && _res?.success) {
//         const publicUrlResponse = await getImageUrl(data?.path);
//         return {
//           success: true,
//           message: _res?.message,
//           data: {
//             ...data,
//             publicUrl: publicUrlResponse?.publicUrl,
//           },
//         };
//       } else {
//         const { error: deleteError } = await supabase.storage
//           .from("kumkum")
//           .remove([data.path]);
//         if (deleteError) {
//           console.error("Error deleting image:", deleteError);
//         }

//         return {
//           success: false,
//           message: _res?.message || "Image validation failed.",
//           data: null,
//         };
//       }
//     }
//   } catch (err) {
//     console.error("Exception during upload:", err);
//     return {
//       success: false,
//       message: err || "Image validation failed.",
//       data: null,
//     };
//   }
// };

export const uploadAndGetImageUrls = async (image: string) => {
  const base64Str = image.replace(/^data:image\/\w+;base64,/, "");

  const res = decode(base64Str);

  //const mimeType = image.substring(image.indexOf(":") + 1, image.indexOf(";"));
  const fileType = "png";
  const prefix = "kumkum";
  const fileName = `${prefix}-${Date.now()}.${fileType}`;
  if (!(res.byteLength > 0)) {
    console.error("[uploadToSupabase] ArrayBuffer is null");
    return {
      success: false,
      message: "ArrayBuffer is null",
      data: null,
    };
  }

  try {
    const { data, error } = await supabase.storage
      .from("kumkum")
      .upload(fileName, res, {
        contentType: "image/png",
        upsert: true,
      });

    if (error) {
      console.log("Upload Error:", error);
      return {
        success: false,
        message: error?.message || "Image validation failed.",
        data: null,
      };
    } else {
     // const objectkey = "stub/" + data?.fullPath;
    //  const _res = await awsRekognition("dateapprecognition", objectkey);
     // if (_res && _res?.success) {
        const publicUrlResponse = await getImageUrl(data?.path);
        return {
          success: true,
          message: "Image uploaded successfully",
          data: {
            ...data,
            publicUrl: publicUrlResponse?.publicUrl,
          },
        };
      // } else {
      //   const { error: deleteError } = await supabase.storage
      //     .from("kumkum")
      //     .remove([data.path]);
      //   if (deleteError) {
      //     console.error("Error deleting image:", deleteError);
      //   }

      //   return {
      //     success: false,
      //     message: _res?.message || "Image validation failed.",
      //     data: null,
      //   };
      // }
    }
  } catch (err) {
    console.error("Exception during upload:", err);
    return {
      success: false,
      message: err || "Image validation failed.",
      data: null,
    };
  }
};

//update email
export const updateEmail = async (email: string) => {
  const getUserToken = await AsyncStorage.getItem("user_token");
  const { data, error } = await supabase
    .from("profiles")
    .update({ email: email })
    .eq("id", getUserToken)
    .select();

  return { data, error };
};

//update phoneNumber, and countryCode
export const updatePhoneNumber = async (
  phoneNumber: string,
  countryCode: string
) => {
  const getUserToken = await AsyncStorage.getItem("user_token");
  const { data, error } = await supabase
    .from("profiles")
    .update({ phoneNumber: phoneNumber, countryCode: countryCode })
    .eq("id", getUserToken)
    .select();

  return { data, error };
};

export const getImageUrl = async (imagePath: string) => {
  const { data } = await supabase.storage
    .from("kumkum")
    .getPublicUrl(imagePath);

  return data;
};

export const getBucketFile = async (bucket: string, fileName: string) => {
  const { data, error } = await supabase.storage.from(bucket).list(fileName);

  return !error && data.length > 0 ? data[0].name : null;
};

export const getProfileImagesCount = async () => {
  const getUserToken = await AsyncStorage.getItem("user_token");
  const { data, error } = await supabase.from("profile_pictures").select();

  return { data, error };
};

export const addOrUpdateProfilePicture = async (
  id: string | null,
  image: string
) => {
  const getUserToken = await AsyncStorage.getItem("user_token");

  // Check if a profile picture with the given ID exists
  if (id) {
    const { data: existingPicture, error: fetchError } = await supabase
      .from("profile_pictures")
      .select()
      .eq("id", id)
      .maybeSingle();

    if (!fetchError && existingPicture) {
      // Update existing picture
      const { data, error } = await supabase
        .from("profile_pictures")
        .update({ blobUrl: image })
        .eq("id", id)
        .select("id, blobUrl")
        .maybeSingle();

      return { data, error };
    }
  } else {
    // If ID doesn't exist or no matching record found, insert new picture
    const { data, error } = await supabase
      .from("profile_pictures")
      .insert({
        blobUrl: image,
        profileId: getUserToken,
      })
      .select("id, blobUrl")
      .maybeSingle();

    return { data, error };
  }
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

export const alreadyAddedQuickPicks = async (quickPickId: string) => {
  const getUserToken = await AsyncStorage.getItem("user_token");
  const { data, error } = await supabase
    .from("profile_quick_picks")
    .select("*")
    .eq("profileId", getUserToken)
    .eq("quickPickId", quickPickId);

  return { data, error };
};

export const addOrUpdateQuickPicksAndFavorites = async (
  quickPickId: string,
  quickPickAnswerId: string,
  preferred: boolean
) => {
  const getUserToken = await AsyncStorage.getItem("user_token");
  const { data: existingData, error: fetchError } = await supabase
    .from("profile_quick_picks")
    .select("id")
    .eq("profileId", getUserToken)
    .eq("quickPickId", quickPickId);

  if (fetchError) {
    console.error("Error fetching existing quick pick:", fetchError);
    return { error: fetchError };
  }

  if (existingData && existingData?.length > 0) {
    // Update the existing record
    const { data: updatedData, error: updateError } = await supabase
      .from("profile_quick_picks")
      .update({ quickPickAnswerId: quickPickAnswerId, preferred: preferred })
      .eq("profileId", getUserToken)
      .eq("quickPickId", quickPickId)
      .select();

    if (updateError) {
      console.error("Error updating quick pick:", updateError);
    }
    return { data: updatedData, error: updateError };
  } else {
    // Insert a new record
    const { data: insertedData, error: insertError } = await supabase
      .from("profile_quick_picks")
      .insert({
        profileId: getUserToken,
        quickPickId,
        quickPickAnswerId,
        preferred,
      })
      .select();

    if (insertError) {
      console.error("Error inserting quick pick:", insertError);
    }
    return { data: insertedData, error: insertError };
  }
};

const insertQuickPicksAndFavorites = async (
  quickPickId: string,
  quickPickAnswerId: string | null,
  preferred: boolean
) => {
  const getUserToken = await AsyncStorage.getItem("user_token");
  const { data: insertedData, error: insertError } = await supabase
    .from("profile_quick_picks")
    .insert({
      profileId: getUserToken,
      quickPickId,
      quickPickAnswerId,
      preferred,
    })
    .select();

  if (insertError) {
    console.error("Error inserting quick pick:", insertError);
    return false;
  } else {
    return insertedData ? true : false;
  }
};

const insertOrUpdateQuickPicksAndFavorites = async (
  quickPickId: string,
  quickPickAnswerIds: string[],
  preferred: boolean
) => {
  if (quickPickAnswerIds && quickPickAnswerIds?.length > 0) {
    const isSuccess = quickPickAnswerIds?.every(async (quickPickAnswerId) => {
      const result = await insertQuickPicksAndFavorites(
        quickPickId,
        quickPickAnswerId,
        preferred
      );
      return result;
    });

    return {
      data: isSuccess,
      error: !isSuccess ? "updating data failed" : null,
    };
  } else {
    const result = await insertQuickPicksAndFavorites(
      quickPickId,
      null,
      preferred
    );
    return { data: result, error: !result ? "updating data failed" : null };
  }
};

export const addOrUpdateQuickPicksAndFavoritesMultiple = async (
  quickPickId: string,
  quickPickAnswerIds: string[],
  preferred: boolean
) => {
  const getUserToken = await AsyncStorage.getItem("user_token");

  const _quickPickAnswerIds =
    quickPickAnswerIds && quickPickAnswerIds?.length > 0
      ? quickPickAnswerIds?.filter(
          (id): id is string => id !== null && id !== undefined
        )
      : [];

  // Fetch the existing entry
  const { data: existingData, error: fetchError } = await supabase
    .from("profile_quick_picks")
    .select("id")
    .eq("profileId", getUserToken)
    .eq("quickPickId", quickPickId);

  if (fetchError) {
    console.error("Error fetching existing quick pick:", fetchError);
    return { error: fetchError };
  }

  if (existingData && existingData?.length > 0) {
    //delete the all existing records
    const { data: deletedData, error: deleteError } = await supabase
      .from("profile_quick_picks")
      .delete()
      .eq("profileId", getUserToken)
      .eq("quickPickId", quickPickId)
      .select();

    if (deleteError) {
      console.error("Error deleting quick pick:", deleteError);
      return { data: null, error: "adding data failed" };
    } else {
      return insertOrUpdateQuickPicksAndFavorites(
        quickPickId,
        _quickPickAnswerIds,
        preferred
      );
    }
  } else {
    return insertOrUpdateQuickPicksAndFavorites(
      quickPickId,
      _quickPickAnswerIds,
      preferred
    );
  }
};

export const getProfileQuickPicks = async () => {
  const getUserToken = await AsyncStorage.getItem("user_token");
  const { data, error } = await supabase
    .from("profile_quick_picks")
    .select(
      `id,
      quickPickId,
      quickPickAnswerId,
      profileId,
      preferred,
      quick_picks(
      id,
      question
    ),
    quick_pick_answers(
    id,
    quickPickId,
    answer
    )
    `
    )
    .eq("profileId", getUserToken);

  return { data, error };
};

export const getQuestionById = async (question: string) => {
  const { data, error } = await supabase
    .from("quick_picks")
    .select("id")
    .eq("question", question)
    .single();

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

//create a new profile with id, email
export const createProfileWithEmail = async (
  id: string,
  email: string,
) => {
  const { data, error } = await supabase
    .from("profiles")
    .insert({
      id: id,
      email: email?.toLowerCase()?.trim(),
    })
    .select();

  return { data, error };
};

// create new profile with id, phoneNumber, countryCode
export const createProfileWithPhone = async (
  id: string,
  phoneNumber: string,
  countryCode: string
) => {
  const { data, error } = await supabase
    .from("profiles")
    .insert({
      id: id,
      phoneNumber: phoneNumber,
      countryCode: countryCode,
    })
    .select();

  return { data, error };
};

export const getProfileData = async () => {
  const getUserToken = await AsyncStorage.getItem("user_token");
  const { data, error } = await supabase
    .from("profiles")
    .select()
    .eq("id", getUserToken);

  return { data, error };
};

export const getProfileFullData = async () => {
  const getUserToken = await AsyncStorage.getItem("user_token");
  const { data, error } = await supabase
    .from("profiles")
    .select(
      "*,profile_pictures:profile_pictures(*),profile_quick_picks:profile_quick_picks(*)"
    )
    .eq("id", getUserToken);

  return { data, error };
};

export const getProfileImagesData = async () => {
  const getUserToken = await AsyncStorage.getItem("user_token");
  const { data, error } = await supabase
    .from("profile_pictures")
    .select()
    .eq("profileId", getUserToken);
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

export const getQuickPicsQuestionById = async (id: string) => {
  const { data, error } = await supabase
    .from("quick_picks")
    .select("*")
    .eq("id", id);
  if (data) {
    return { data, error };
  } else {
    return null;
  }
};

export const getQuickPicsAnswers = async () => {
  const { data, error } = await supabase.from("quick_pick_answers").select();
  return { data, error };
};

export const getQuickPicsAnswersById = async (
  id: string,
  quickPickId: string
) => {
  const { data, error } = await supabase
    .from("quick_pick_answers")
    .select("*")
    .eq("id", id)
    .eq("quickPickId", quickPickId);

  if (data) {
    return { data, error };
  } else {
    return null;
  }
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

export const getReligion = async () => {
  const getUserToken = await AsyncStorage.getItem("user_token");
  const { data, error } = await supabase
    .from("profiles")
    .select("religion")
    .eq("id", getUserToken)
    .single();

  return { data, error };
};

export const getMarital = async () => {
  const getUserToken = await AsyncStorage.getItem("user_token");
  const { data, error } = await supabase
    .from("profile_quick_picks")
    .select("quickPickAnswerId")
    .eq("profileId", getUserToken)
    .eq("quickPickId", "03977c9f-f351-4407-9bba-905fd4cbd14b")
    .single();

  if (data) {
    const { data: maritalData, error: maritalError } = await supabase
      .from("quick_pick_answers")
      .select("answer")
      .eq("id", data.quickPickAnswerId)
      .single();

    return { data: maritalData, error: maritalError };
  } else {
    return { data: null, error };
  }
};

export const getSuggsesstionMarital = async (id: string) => {
  const { data, error } = await supabase
    .from("profile_quick_picks")
    .select("quickPickAnswerId")
    .eq("profileId", id)
    .eq("quickPickId", "03977c9f-f351-4407-9bba-905fd4cbd14b")
    .single();

  if (data) {
    const { data: maritalData, error: maritalError } = await supabase
      .from("quick_pick_answers")
      .select("answer")
      .eq("id", data.quickPickAnswerId)
      .single();

    return { data: maritalData, error: maritalError };
  } else {
    return { data: null, error };
  }
};

export const getQuestionAnswer = async (quickPickId: string) => {
  const getUserToken = await AsyncStorage.getItem("user_token");
  const { data, error } = await supabase
    .from("profile_quick_picks")
    .select("quickPickAnswerId")
    .eq("profileId", getUserToken)
    .eq("quickPickId", quickPickId)
    .single();

  if (data) {
    const { data: resData, error: resError } = await supabase
      .from("quick_pick_answers")
      .select("answer")
      .eq("id", data.quickPickAnswerId)
      .single();

    return { data: resData, error: resError };
  } else {
    return { data: null, error };
  }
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
    .select("*")
    .eq("id", getUserToken);

  return { data, error };
};

export const getUserGender = async () => {
  const getUserToken = await AsyncStorage.getItem("user_token");
  const { data, error } = await supabase
    .from("profiles")
    .select("gender")
    .eq("id", getUserToken);

  return { data, error };
};

export const getCurrentScreen = async () => {
  const getUserToken = await AsyncStorage.getItem("user_token");
  const { data, error } = await supabase
    .from("profiles")
    .select("currentScreen")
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

export const updateFirstAndLastName = async (
  firstNameValue: string,
  lastNameValue: string | undefined
) => {
  const getUserToken = await AsyncStorage.getItem("user_token");
  const { data, error } = await supabase
    .from("profiles")
    .update({
      firstName: firstNameValue,
      lastName: lastNameValue ? lastNameValue : "",
    })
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

export const findDisplayName = async (value: string) => {
  const { data, error } = await supabase
    .from("profiles")
    .select("*")
    .ilike("displayName", value?.trim()?.toLowerCase())
    .single();

  if (data || error) {
    return { data, error };
  } else {
    return null;
  }
};

export const findEmailIsExistOrNot = async (value: string) => {
  const { data, error } = await supabase
    .from("profiles")
    .select("*")
    .eq("email", value?.trim()?.toLowerCase())
    .single();

  if (data) {
    return true;
  } else {
    return false;
  }
};

// Check if the email is already in use
export const isEmailExistOrNot = async (
  value: string,
) => {
  const { data, error } = await supabase
    .from("profiles")
    .select("id,email")
    .eq("email", value?.trim()?.toLowerCase())
    .maybeSingle();

  if (data) {
    return true;
  } else {
    return false;
  }
};

// export const isPhoneExistOrNot = async (
//   value: string,
// ) => {
//   try {
//     // Using auth.signInWithOtp to check if a phone exists in Supabase Auth
//     // Note: This will send an OTP if the phone exists
//     const { error } = await supabase.auth.signInWithOtp({
//       phone: value?.trim(),
//     });
    
//     // If there's an error about user not found, the phone is not registered
//     if (error && error.message.toLowerCase().includes("user not found")) {
//       return true;
//     }
    
//     // If no error or different error, assume the phone might exist
//     return false;
//   } catch (err) {
//     console.error("Error checking phone existence:", err);
//     return false;
//   }
// };

// Check if the phone number is already in use from authentication
export const isPhoneExistOrNot = async (
  value: string,
) => {
  const { data, error } = await supabase
    .from("profiles")
    .select("id,phoneNumber")
    .eq("phoneNumber", value?.trim()?.toLowerCase())
    .maybeSingle();

  if (data) {
    return true;
  } else {
    return false;
  }
};

export const addBlockReason = async (
  reportedId: string,
  description: string,
  reason: ReportEnum
) => {
  const getUserToken = await AsyncStorage.getItem("user_token");

  // First check if a report already exists
  const { data: existingReport } = await supabase
    .from("profile_reports")
    .select()
    .eq("reporter_profile_id", getUserToken)
    .eq("reported_profile_id", reportedId);

  if (existingReport && existingReport.length > 0) {
    // Update existing report
    const { data, error } = await supabase
      .from("profile_reports")
      .update({
        description: description || null,
        reason: reason,
      })
      .eq("reporter_profile_id", getUserToken)
      .eq("reported_profile_id", reportedId)
      .select();

    return { data, error };
  } else {
    // Create new report
    const { data, error } = await supabase
      .from("profile_reports")
      .insert({
        description: description || null,
        reason: reason,
        reported_profile_id: reportedId,
        reporter_profile_id: getUserToken,
      })
      .select();

    return { data, error };
  }
};

export const updateBlockReasonByUserId = async (
  partnerId: string,
  value: string
) => {
  const getUserToken = await AsyncStorage.getItem("user_token");

  const { data, error } = await supabase
    .from("interactions")
    .update({ blockReason: value, isBlocked: true })
    .eq("userId", getUserToken)
    .eq("partnerId", partnerId)
    .select();

  return { data, error };
};

export const updateBlockUser = async (partnerId: string, value: boolean) => {
  const getUserToken = await AsyncStorage.getItem("user_token");
  const { data, error } = await supabase
    .from("interactions")
    .update({ isBlocked: value })
    .eq("userId", getUserToken)
    .eq("partnerId", partnerId)
    .select();

  return { data, error };
};

export const editUsernameValidity = async (newUsername: string) => {
  const userId = await AsyncStorage.getItem('user_token');
  // First, get the user's current username
  const {data: currentUser, error: userError} = await supabase
    .from('profiles')
    .select('id, displayName')
    .eq('id', userId)
    .maybeSingle();

  if (userError) {
    return false;
  }

  // If user already has this username (case-insensitive comparison), allow update
  if (currentUser?.displayName?.toLowerCase() === newUsername.toLowerCase()) {
    // User already has this username, no need to update
    return true;
  }

  // Check if any user has this username
  const {data, error} = await supabase
    .from('profiles')
    .select('id, displayName')
    .ilike('displayName', newUsername);

  if (error) {
    return false;
  }

  // If username exists and belongs to another user
  if (data && data.length > 0) {
    return false;
  }

  // Username is available, update it
  return true;
};

export const updateDisplayNameWithValidate = async (value: string) => {
  const getUserToken = await AsyncStorage.getItem("user_token");
  const findData = await editUsernameValidity(value);
  if (!findData) {
    return {
      data: null,
      error: "Sorry, that name's taken. Please try another",
    };
  } else {
    const { data, error } = await supabase
      .from("profiles")
      .update({ displayName: value })
      .eq("id", getUserToken)
      .select();
    return { data, error };
  }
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

export const updateLatitude = async (value: number | null) => {
  const getUserToken = await AsyncStorage.getItem("user_token");
  const { data, error } = await supabase
    .from("profiles")
    .update({ latitude: value })
    .eq("id", getUserToken)
    .select();

  return { data, error };
};

export const updateLongitude = async (value: number | null) => {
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

export const updateBirthDateVisibility = async (value: boolean) => {
  const getUserToken = await AsyncStorage.getItem("user_token");
  const { data, error } = await supabase
    .from("profiles")
    .update({ dateOfBirthVisible: value })
    .eq("id", getUserToken)
    .select();

  return { data, error };
};

export const updateHoroscopePref = async (value: string) => {
  const getUserToken = await AsyncStorage.getItem("user_token");
  const { data, error } = await supabase
    .from("profiles")
    .update({ horoscopePref: value })
    .eq("id", getUserToken)
    .select();

  return { data, error };
};

export const updateSignUp = async (value: Screens) => {
  const getUserToken = await AsyncStorage.getItem("user_token");
  const { data, error } = await supabase
    .from("profiles")
    .update({ currentScreen: value })
    .eq("id", getUserToken)
    .select();

  return { data, error };
};

export const checkBio = async () => {
  const getUserToken = await AsyncStorage.getItem("user_token");
  const { data, error } = await supabase
    .from("profiles")
    .select("bio")
    .eq("id", getUserToken);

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

export const updatePremium = async (value: boolean) => {
  const getUserToken = await AsyncStorage.getItem("user_token");
  const { data, error } = await supabase
    .from("profiles")
    .update({ premium: value })
    .eq("id", getUserToken)
    .select();

  return { data, error };
};

export const updateProfilePercentageValue = async (
  isIncrement: boolean,
  value: number
) => {
  const getUserToken = await AsyncStorage.getItem("user_token");
  const { data: currentData, error: fetchError } = await supabase
    .from("profiles")
    .select("profilePercentage")
    .eq("id", getUserToken)
    .single();

  if (fetchError) {
    console.error("Error fetching profile percentage:", fetchError);
    return { error: fetchError };
  }

  let newPercentage =
    (currentData.profilePercentage || 0) + (isIncrement ? value : -value);

  const { data, error } = await supabase
    .from("profiles")
    .update({ profilePercentage: newPercentage })
    .eq("id", getUserToken)
    .select();

  return { data, error };
};

export const updateImageBlur = async (value: boolean) => {
  const getUserToken = await AsyncStorage.getItem("user_token");
  const { data, error } = await supabase
    .from("profiles")
    .update({ isImageBlur: value })
    .eq("id", getUserToken)
    .select();

  return { data, error };
};

export const updateUnmatched = async (chatId: string, value: boolean) => {
  const { data, error } = await supabase
    .from("chats")
    .update({ unMatched: value })
    .eq("id", chatId)
    .select();

  return { data, error };
};

export const updateFcmToken = async () => {
  const getUserToken = await AsyncStorage.getItem("user_token");
  const fcmToken = await AsyncStorage.getItem("fcmToken");
  if (fcmToken) {
    const { data, error } = await supabase
      .from("profiles")
      .update({ fcm_token: fcmToken })
      .eq("id", getUserToken)
      .select();

    return { data, error };
  }
};

//-----------------Delete Functions-------------------//
export const deleteProfilePictures = async (ids: string[]) => {
  const { data, error } = await supabase
    .from("profile_pictures")
    .delete()
    .in("id", ids);

  // Delete the images from storage
  if (data) {
    const { error: storageError } = await supabase.storage
      .from("kumkum")
      .remove(ids.map((id) => `public/${id}`));
    if (storageError) {
      console.error("Error deleting images from storage:", storageError);
      return { data: null, error: storageError };
    }
    return { data, error: null };
  } else {
    console.error("Error deleting profile pictures:", error);
    return { data: null, error };
  }
};

export const deleteInteractions = async (partnerId: string) => {
  const getUserToken = await AsyncStorage.getItem("user_token");
  const { data, error } = await supabase
    .from("interactions")
    .delete()
    .eq("userId", getUserToken)
    .eq("partnerId", partnerId)
    .select();

  return { data, error };
};

export const getNotificationData = async (page: number, limit: number = 10) => {
  const getUserToken = await AsyncStorage.getItem("user_token");
  const offset = (page - 1) * limit;

  const { count: totalCount } = await supabase
    .from("notifications")
    .select("*", { count: "exact", head: true })
    .eq("user_id", getUserToken);

  let query = supabase
    .from("notifications")
    .select("*")
    .eq("user_id", getUserToken)
    .order("createdOn", { ascending: false })
    .range(offset, offset + limit - 1);

  const { data, error } = await query;

  return {
    data,
    totalCount,
    error,
  };
};

export const readNotification = async () => {
  const getUserToken = await AsyncStorage.getItem("user_token");

  // Changed .eq("read", true) to .eq("read", false) since we want to update unread notifications
  const { data, error } = await supabase
    .from("notifications")
    .update({ read: true })
    .eq("user_id", getUserToken)
    .eq("read", false) // Fix: Changed to false to update unread notifications
    .select();

  return { data, error };
};

export const createOrUpdateSettings = async (field: string, value: boolean) => {
  const getUserToken = await AsyncStorage.getItem("user_token");

  // First check if settings exist for this user
  const { data: existingSettings } = await supabase
    .from("profile_settings")
    .select()
    .eq("profileId", getUserToken)
    .single();

  if (existingSettings) {
    // Update existing settings
    const { data, error } = await supabase
      .from("profile_settings")
      .update({ [field]: value })
      .eq("profileId", getUserToken)
      .select();
    return { data, error };
  } else {
    // Create new settings
    const { data, error } = await supabase
      .from("profile_settings")
      .insert({ profileId: getUserToken, [field]: value })
      .select();
    return { data, error };
  }
};

// fetch profile_settings by profileId
export const getProfileSettings = async () => {
  const getUserToken = await AsyncStorage.getItem("user_token");
  const { data, error } = await supabase
    .from("profile_settings")
    .select()
    .eq("profileId", getUserToken)
    .single();

  return { data, error };
};

export const getChatUserSettings = async (chatId: string) => {
  const getUserToken = await AsyncStorage.getItem("user_token");
  const { data, error } = await supabase
    .from("chat_users")
    .select()
    .eq("chatId", chatId)
    .eq("profileId", getUserToken);

  return { data, error };
};

export const createOrUpdateUserChatSettings = async (
  chatId: string,
  field: string,
  value: boolean
) => {
  const getUserToken = await AsyncStorage.getItem("user_token");

  const { data, error } = await supabase
    .from("chat_users")
    .update({ [field]: value })
    .eq("chatId", chatId)
    .eq("profileId", getUserToken)
    .select();
  return { data, error };
};

export const checkAllNotificationsRead = async () => {
  const getUserToken = await AsyncStorage.getItem("user_token");

  const { data, error } = await supabase
    .from("notifications")
    .select("read")
    .eq("user_id", getUserToken)
    .eq("read", false);

  if (error) {
    console.error("Error checking notifications:", error);
    return false;
  }

  // If there are no unread notifications (data is empty), all are read
  return !data || data.length === 0 ? true : false;
};


export const updateSwipeLimit = async () => {
  const getUserToken = await AsyncStorage.getItem("user_token");

  // Fetch current swipeLimit
  const { data: currentSettings, error: fetchError } = await supabase
    .from("profiles")
    .select("swipeLimit")
    .eq("id", getUserToken)
    .single();

  if (fetchError) {
    return { data: null, error: fetchError };
  }

  const currentLimit = currentSettings?.swipeLimit ?? 0;
  const newLimit = currentLimit + 1;

  const { data, error } = await supabase
    .from("profiles")
    .update({ swipeLimit: newLimit })
    .eq("id", getUserToken)
    .select();

  return { data, error };
};


export const getSwipeLimit = async () => {
  const getUserToken = await AsyncStorage.getItem("user_token");

  const { data, error } = await supabase
    .from("profiles")
    .select("swipeLimit")
    .eq("id", getUserToken)
    .single();

  return { data, error };
};
