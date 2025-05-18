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
import { LocationType, MainProfileType } from "../dataTypes";
import {
  checkAuthMethod,
  getAuthorization,
} from "../services/supabase/SupabaseAuth";
import { getMarital } from "../services/ProfileServices/ProfileService";
import {
  fetchLocation,
  getAddressFromCoordinates,
} from "../helpers/LocationHelper/LocationHelper";
import { getFormattedPrice } from "../utils/currency";
import { userInfo } from "../services/Auth/authServices";
import { Question } from "../types/QuickPicks";

// AsyncStorage Keys
const STORED_SKIP_STEP = "STORED_SKIP_STEP";
const PROFILE_LOADING_KEY = "PROFILE_LOADING_KEY";
const PROFILE_DATA_KEY = "PROFILE_DATA_KEY";
const AUTHORIZATION_KEY = "AUTHORIZATION_KEY";
const QUESTIONS_ANSWERS_KEY = "QUESTIONS_ANSWERS_KEY";

export interface Authorization {
  email: string;
  phone: string;
  isPhoneVerified: boolean;
  isEmailVerified: boolean;
  primaryProvider?: string;
  providers?: string[];
}

interface GlobalContextType {
  skipStep: boolean;
  setSkipStep: (val: boolean) => void;
  clear: () => void;
  profileLoading: boolean;
  setProfileLoading: (val: boolean) => void;
  isUnreadNotifications: boolean;
  profileData: MainProfileType | undefined;
  setProfileData: React.Dispatch<
    React.SetStateAction<MainProfileType | undefined>
  >;
  maritalStatus: string;
  setMaritalStatus: React.Dispatch<React.SetStateAction<string>>;
  location: string;
  setLocation: React.Dispatch<React.SetStateAction<string>>;
  isLoading: boolean;
  setIsLoading: React.Dispatch<React.SetStateAction<boolean>>;
  handleFetchUserData: () => void;
  currency: string;
  authorization: Authorization | undefined;
  setAuthorization: React.Dispatch<
    React.SetStateAction<Authorization | undefined>
  >;
  setQutionsAndAnswers: React.Dispatch<
    React.SetStateAction<Question[]>
  >;
  qutionsAndAnswers: Question[];
}

const GlobalContext = createContext<GlobalContextType | undefined>(undefined);

export const GlobalProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const [skipStep, setSkipStep] = useState<boolean>(false);
  const [profileLoading, setIsProfileLoading] = useState<boolean>(false);
  const [isUnreadNotifications, setIsUnreadNotifications] =
    useState<boolean>(false);

  const [profileData, setProfileData] = useState<MainProfileType | undefined>(
    undefined
  );
  const [maritalStatus, setMaritalStatus] = useState("");
  const [location, setLocation] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [currency, setCurrency] = useState("$24.99");
  const [authorization, setAuthorization] = useState<Authorization | undefined>(
    {
      email: "",
      phone: "",
      isPhoneVerified: false,
      isEmailVerified: false,
    }
  );
  const [qutionsAndAnswers, setQutionsAndAnswers] =
    useState<Question[]>([]);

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
      location?.coords?.latitude || 0,
      location?.coords?.longitude || 0
    ).then((res) => {
      if (res) {
        setLocation(res);
      } else {
        console.log("Error in fetching address from coordinates");
      }
    });
  };

  const fetchAutherization = async () => {
    const res = await getAuthorization();
    if (!res) {
      console.log("Error in fetching authorization");
      setAuthorization(undefined);
    } else {
      setAuthorization(res);
    }
  };

  const fetchProfileData = async () => {
    await userInfo().then((res) => {
      if (res.success === false) {
        console.log("Error", res.message);
      } else {
        setProfileData(res?.data!);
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
        await fetchAutherization(),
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

  const getStoredProfileData = async () => {
    const val = await AsyncStorage.getItem(PROFILE_DATA_KEY);
    setProfileData(val ? JSON.parse(val) : undefined);
  };

  const setStoredProfileData = async (data: MainProfileType | undefined) => {
    await AsyncStorage.setItem(PROFILE_DATA_KEY, JSON.stringify(data));
    await getStoredProfileData();
  };

  const getStoredAuthorization = async () => {
    const val = await AsyncStorage.getItem(AUTHORIZATION_KEY);
    setAuthorization(val ? JSON.parse(val) : undefined);
  };

  const setStoredAuthorization = async (data: Authorization | undefined) => {
    await AsyncStorage.setItem(AUTHORIZATION_KEY, JSON.stringify(data));
    await getStoredAuthorization();
  };

  const getStoredQuestionsAndAnswers = async () => {
    const val = await AsyncStorage.getItem(QUESTIONS_ANSWERS_KEY);
    setQutionsAndAnswers(val ? JSON.parse(val) : []);
  };

  const setStoredQuestionsAndAnswers = async (data: Question[]) => {
    await AsyncStorage.setItem(QUESTIONS_ANSWERS_KEY, JSON.stringify(data));
    await getStoredQuestionsAndAnswers();
  };

  const checkUserToken = async () => {
    const token = await AsyncStorage.getItem("user_token");
    if (token) {
      if (!profileData) {
        handleFetchUserData();
        setProfileLoading(false);
      }
    }
  };

  const clear = async () => {
    await AsyncStorage.clear();
    setMaritalStatus("");
    setLocation("");
    setProfileData(undefined);
    setProfileLoading(false);
    setSkipStep(false);
    setAuthorization(undefined);
    setQutionsAndAnswers([]);
    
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
    getStoredProfileData();
    getStoredAuthorization();
    getStoredQuestionsAndAnswers();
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
  }, [profileData]);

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
        setProfileData: (value) => {
          if (typeof value === 'function') {
            // Handle function updater pattern
            setProfileData((prev) => {
              const newValue = value(prev);
              setStoredProfileData(newValue);
              return newValue;
            });
          } else {
            // Handle direct value update
            setProfileData(value);
            setStoredProfileData(value);
          }
        },
        maritalStatus,
        setMaritalStatus,
        location,
        setLocation,
        isLoading,
        setIsLoading,
        handleFetchUserData,
        currency,
        authorization,
        setAuthorization: (value) => {
          if (typeof value === 'function') {
            // Handle function updater pattern
            setAuthorization((prev) => {
              const newValue = value(prev);
              setStoredAuthorization(newValue);
              return newValue;
            });
          } else {
            // Handle direct value update
            setAuthorization(value);
            setStoredAuthorization(value);
          }
        },
        setQutionsAndAnswers: (value) => {
          if (typeof value === 'function') {
            // Handle function updater pattern
            setQutionsAndAnswers((prev) => {
              const newValue = value(prev);
              setStoredQuestionsAndAnswers(newValue);
              return newValue;
            });
          } else {
            // Handle direct value update
            setQutionsAndAnswers(value);
            setStoredQuestionsAndAnswers(value);
          }
        },
        qutionsAndAnswers,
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
