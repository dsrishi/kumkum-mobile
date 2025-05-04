import { supabase } from "../../api/Supabase";
import { MainProfileType, ProfilePictureType } from "../../dataTypes";

export const getProfileDeatils = async (id: string) => {
  const { data: profileData, error: profileError } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", id)
    .maybeSingle<MainProfileType>();

  if (profileError || !profileData) {
    console.error("Error fetching profile data:", profileError);
    return null;
  }

  const { data: pictureData, error: pictureError } = (await supabase
    .from("profile_pictures")
    .select("blobUrl, id")
    .eq("profileId", id)
    .order("createdOn", { ascending: true })) as {
    data: ProfilePictureType[];
    error: any;
  };

  if (pictureError) {
    console.error("Error fetching profile picture:", pictureError);
    return null;
  }

  const data = {
    ...profileData,
    profilePictures:
      pictureData && pictureData?.length > 0
        ? pictureData
        : [],
  };

  return profileError && !data ? null : data;
};

export const userInfo = async () => {
  const { data, error } = await supabase.auth.getUser();
  if (error) {
    console.error("Error fetching user info:", error);
    return {
      success: false,
      message: "Error fetching user info",
      data: null,
    };
  }
  const userId = data?.user?.id;

  const profileData = await getProfileDeatils(userId);
  if (!profileData) {
    return {
      success: false,
      message: "Error fetching profile data",
      data: null,
    };
  }

  return {
    success: true,
    message: "User info fetched successfully",
    data: profileData,
  };
};
