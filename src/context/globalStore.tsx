import React, {
  createContext,
  useState,
  ReactNode,
  useContext,
  useEffect,
} from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { ScreenNames } from "../navigationTypes";
import { supabase } from "../api/Supabase";
import { AppState } from "react-native";
import {
  LocationType,
  MainProfileType,
  ProfilePictureType,
} from "../dataTypes";
import { checkAuthMethod } from "../services/supabase/SupabaseAuth";
import {
  getMarital,
  getProfileData,
  getUploadedPictures,
} from "../services/ProfileServices/ProfileService";
import {
  fetchLocation,
  getAddressFromCoordinates,
} from "../helpers/LocationHelper/LocationHelper";
import { getFormattedPrice } from "../utils/currency";

interface GlobalContextType {
  skipStep: boolean;
  setSkipStep: (val: boolean) => void;
  clear: () => void;
  profileLoading: boolean;
  setProfileLoading: (val: boolean) => void;
  isUnreadNotifications: boolean;
  profileData: MainProfileType[];
  setProfileData: React.Dispatch<React.SetStateAction<MainProfileType[]>>;
  uploadPictures: ProfilePictureType[];
  setUploadPictures: React.Dispatch<React.SetStateAction<ProfilePictureType[]>>;
  phone: string;
  setPhone: React.Dispatch<React.SetStateAction<string>>;
  maritalStatus: string;
  setMaritalStatus: React.Dispatch<React.SetStateAction<string>>;
  location: string;
  setLocation: React.Dispatch<React.SetStateAction<string>>;
  isLoading: boolean;
  setIsLoading: React.Dispatch<React.SetStateAction<boolean>>;
  handleFetchUserData: () => void;
  currency: string;
}

const GlobalContext = createContext<GlobalContextType | undefined>(undefined);

export const GlobalProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const STORED_SKIP_STEP = "STORED_SKIP_STEP";
  const PROFILE_LOADING_KEY = "PROFILE_LOADING_KEY";
  const [skipStep, setSkipStep] = useState<boolean>(false);
  const [profileLoading, setIsProfileLoading] = useState<boolean>(false);
  const [isUnreadNotifications, setIsUnreadNotifications] =
    useState<boolean>(false);

  const [profileData, setProfileData] = useState<MainProfileType[]>([]);
  const [uploadPictures, setUploadPictures] = useState<ProfilePictureType[]>(
    []
  );
  const [phone, setPhone] = useState("");
  const [maritalStatus, setMaritalStatus] = useState("");
  const [location, setLocation] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [currency, setCurrency] = useState("$24.99");

  async function fetchCheckAuthMethod() {
    const method = await checkAuthMethod();
    if (method) {
      setPhone(method?.phone ? method?.phone : "");
    }
  }

  async function getMaritalStatus() {
    const data = await getMarital();
    if (data?.error) {
      console.log("getMaritalStatus error", data?.error);
    } else {
      setMaritalStatus(data?.data?.answer);
    }
  }

  const fetchCurrentLocation = async () => {
    const location: LocationType = (await fetchLocation()) as LocationType;
    await getAddressFromCoordinates(
      location.coords.latitude,
      location.coords.longitude
    ).then((res) => {
      if (res) {
        setLocation(res);
      } else {
        console.log("Error in fetching address from coordinates");
      }
    });
  };

  const fetchProfileData = async () => {
    await getProfileData().then((res) => {
      if (res.error) {
        console.log("Error", res.error);
      } else {
        setProfileData(res.data || []);
      }
    });
  };

  const fetchUploadPictures = async () => {
    await getUploadedPictures().then((res) => {
      if (res.error) {
        console.log("Error", res.error);
      } else {
        setUploadPictures(res.data || []);
      }
    });
  };

  const handleFetchUserData = async () => {
    setIsLoading(true);
    const accessToken = await AsyncStorage.getItem("access_token");
    const userToken = await AsyncStorage.getItem("user_token");
    if (!accessToken || !userToken) {
      setIsLoading(false);
      return;
    }
    try {
      const results = await Promise.allSettled([
        await fetchProfileData(),
        await fetchUploadPictures(),
        await fetchCheckAuthMethod(),
        await getMaritalStatus(),
        await fetchCurrentLocation(),
      ]);

      // Process results
      results.forEach((result, index) => {
        if (result.status === "fulfilled") {
        } else {
          console.log(`Method ${index + 1} failed with:`, result.reason);
        }
      });
    } catch (err) {
      console.error("Unexpected error:", err);
    } finally {
      setIsLoading(false);
    }
  };

  const getStoredSkipStep = async () => {
    const val = await AsyncStorage.getItem(STORED_SKIP_STEP);
    setSkipStep(val ? JSON.parse(val) : false);
  };

  const setStoredSkipStep = async (val: boolean) => {
    await AsyncStorage.setItem(STORED_SKIP_STEP, JSON.stringify(val));
    await getStoredSkipStep();
  };

  const getProfileLoading = async () => {
    const val = await AsyncStorage.getItem(PROFILE_LOADING_KEY);
    setIsProfileLoading(val ? JSON.parse(val) : false);
  };

  const setProfileLoading = async (val: boolean) => {
    await AsyncStorage.setItem(PROFILE_LOADING_KEY, JSON.stringify(val));
    await getProfileLoading();
  };

  const checkUserToken = async () => {
    const token = await AsyncStorage.getItem("user_token");
    if (token) {
      if (!profileData.length) {
        handleFetchUserData();
        setProfileLoading(false);
      }
    }
  };

  const clear = async () => {
    await AsyncStorage.clear();
    setPhone("");
    setMaritalStatus("");
    setLocation("");
    setProfileData([]);
    setUploadPictures([]);
    setProfileLoading(false);
    setSkipStep(false);
  };
  const setupOnlineStatus = async () => {
    const getUserToken = await AsyncStorage.getItem("user_token");
    if (!getUserToken) return;

    const updateOnlineStatus = async (isOnline: boolean) => {
      try {
        console.log("Updating online status:", new Date(), isOnline);
        const { error } = await supabase
          .from("profiles")
          .update({
            onlineStatus: isOnline,
            lastSeen: new Date().toLocaleString(),
          })
          .eq("id", getUserToken);

        if (error) {
         // console.error("Error updating online status:", error);
        }
      } catch (error) {
        console.error("Failed to update online status:", error);
      }
    };

    const handleAppStateChange = (nextAppState: string) => {
      console.log("App State Changed:", nextAppState);
      if (nextAppState === "active") {
        updateOnlineStatus(true);
      } else {
        updateOnlineStatus(false);
      }
    };

    // Set initial online status
    await updateOnlineStatus(true);

    // Subscribe to app state changes
    const subscription = AppState.addEventListener(
      "change",
      handleAppStateChange
    );

    // Cleanup function
    return () => {
      updateOnlineStatus(false);
      subscription.remove();
    };
  };

  useEffect(() => {
    getStoredSkipStep();
    getProfileLoading();
    // handleCurrency();
    handleFetchUserData();
    setupOnlineStatus();
    checkUserToken();
  }, []);

  useEffect(() => {
    const getUserToken = async () => await AsyncStorage.getItem("user_token");
    const fetchUnreadNotifications = async (token: string) => {
      const { data, error } = await supabase
        .from("notifications")
        .select("*")
        .eq("user_id", token)
        .eq("read", false);

      if (error) {
        console.error("Error fetching notifications:", error);
        return;
      }

      setIsUnreadNotifications(data && data.length > 0);
    };

    const setupNotificationListener = async () => {
      const token = await getUserToken();
      if (!token) return;

      // Initial fetch
      await fetchUnreadNotifications(token);

      // Setup realtime subscription
      const subscription = supabase
        .channel("notifications")
        .on(
          "postgres_changes",
          { event: "*", schema: "public", table: "notifications" },
          async () => await fetchUnreadNotifications(token)
        )
        .subscribe();

      return () => subscription.unsubscribe();
    };

    const cleanup = setupNotificationListener();
    return () => {
      cleanup.then((unsubscribe) => unsubscribe?.());
    };
  }, []);

  useEffect(() => {
    checkUserToken();
  }, [profileData, uploadPictures]);

  const handleCurrency = async () => {
    const currency = await getFormattedPrice(24.99);
    setCurrency(currency);
  };

  return (
    <GlobalContext.Provider
      value={{
        skipStep,
        setSkipStep: setStoredSkipStep,
        clear,
        profileLoading,
        setProfileLoading,
        isUnreadNotifications,
        profileData,
        setProfileData,
        uploadPictures,
        setUploadPictures,
        phone,
        setPhone,
        maritalStatus,
        setMaritalStatus,
        location,
        setLocation,
        isLoading,
        setIsLoading,
        handleFetchUserData,
        currency,
      }}
    >
      {children}
    </GlobalContext.Provider>
  );
};

export const useGlobalContext = () => {
  const context = useContext(GlobalContext);
  if (!context) {
    throw new Error("useGlobalContext must be used within a GlobalProvider");
  }
  return context;
};
