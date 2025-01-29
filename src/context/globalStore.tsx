import React, {
  createContext,
  useState,
  ReactNode,
  useContext,
  useEffect,
} from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { ScreenNames } from "../navigationTypes";

interface GlobalContextType {
  skipStep: boolean;
  setSkipStep: (val: boolean) => void;
  clear: () => void;
  profileLoading: boolean;
  setProfileLoading: (val: boolean) => void;
}

const GlobalContext = createContext<GlobalContextType | undefined>(undefined);

export const GlobalProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const STORED_SKIP_STEP = "STORED_SKIP_STEP";
  const PROFILE_LOADING_KEY = "PROFILE_LOADING_KEY";
  const [skipStep, setSkipStep] = useState<boolean>(false);
  const [profileLoading, setIsProfileLoading] = useState<boolean>(false);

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

  return (
    <GlobalContext.Provider
      value={{
        skipStep,
        setSkipStep: setStoredSkipStep,
        clear,
        profileLoading,
        setProfileLoading,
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
