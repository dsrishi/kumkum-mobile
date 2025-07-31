import AsyncStorage from "@react-native-async-storage/async-storage";
import { supabase } from "../api/Supabase";

export type ProfileSwipes = {
  profile_id: string;
  swipeDate: Date;
  id: string;
  swipeCount: number;
  timezone: string;
  lastSwipeTime: Date;
  timezoneOffset: string;
};

export const createProfileSwipeRecord = async (swipeCount:number)=> {
const currentTimeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
const profileId = await AsyncStorage.getItem("user_token");
const { data, error } = await supabase
    .from("profile_swipes")
    .insert({
        profile_id: profileId,
        swipeCount: swipeCount,
        swipeDate: new Date(),
        timezone: currentTimeZone,
        lastSwipeTime: new Date().toISOString(),
        timezoneOffset: new Date().getTimezoneOffset().toString(),
    })
    .select()
    .single();

  if (error) {
    console.error("Error creating profile swipe record:", error);
    return {
      data: null,
      error: error.message,
    };
  }

  return {
    data: data as ProfileSwipes,
    error: null,
  }
};


export const getProfileSwipes = async () => {
    const profileId = await AsyncStorage.getItem("user_token");
    const { data, error } = await supabase
        .from("profile_swipes")
        .select("swipeCount")
        .eq("profile_id", profileId)
        .order("swipeDate", { ascending: false })
        .limit(1)
        .maybeSingle();

    if (error) { // PGRST116: No rows found
        console.error("Error fetching profile swipes:", error);
        return {
            data: null,
            error: error.message,
        };
    }

    return {
        data: data && data.swipeCount ? data.swipeCount : 0,
        error: null,
    };
};