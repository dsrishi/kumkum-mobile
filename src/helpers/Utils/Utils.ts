import AsyncStorage from "@react-native-async-storage/async-storage";

//Calculate age from date of birth
export const calculateAge = (dob: string) => {
  const dateOfBirth = new Date(dob);
  const diff_ms = Date.now() - dateOfBirth.getTime();
  const age_dt = new Date(diff_ms);
  return Math.abs(age_dt.getUTCFullYear() - 1970);
};

export const updateProfilePercentage = async (screenPoints: number) => {
  const profilePercentage = await AsyncStorage.getItem("profile_percentage");
  if (profilePercentage) {
    const updatedProfilePercentage = parseInt(profilePercentage) + screenPoints;
    await AsyncStorage.setItem(
      "profile_percentage",
      updatedProfilePercentage.toString()
    );
  }
};
