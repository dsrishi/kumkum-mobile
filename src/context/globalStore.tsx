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

interface GlobalContextType {
  skipStep: boolean;
  setSkipStep: (val: boolean) => void;
  clear: () => void;
  profileLoading: boolean;
  setProfileLoading: (val: boolean) => void;
  isUnreadNotifications: boolean;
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

  const clear = async () => {
    await AsyncStorage.clear();
    setSkipStep(false);
  };
  useEffect(() => {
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
            console.error("Error updating online status:", error);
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

    setupOnlineStatus();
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
    getStoredSkipStep();
    getProfileLoading();
  }, []);

  return (
    <GlobalContext.Provider
      value={{
        skipStep,
        setSkipStep: setStoredSkipStep,
        clear,
        profileLoading,
        setProfileLoading,
        isUnreadNotifications,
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
