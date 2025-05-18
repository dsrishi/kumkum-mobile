import {
  getProfilePercentage,
  updateProfileCompletePercentage,
  updateProfilePercentageValue,
} from "../../services/ProfileServices/ProfileService";

import AsyncStorage from "@react-native-async-storage/async-storage";

//Calculate age from date of birth
export const calculateAge = (dob: string) => {
  const dateOfBirth = new Date(dob);
  const diff_ms = Date.now() - dateOfBirth.getTime();
  const age_dt = new Date(diff_ms);
  return Math.abs(age_dt.getUTCFullYear() - 1970);
};

// export const updateProfilePercentage = async (screenPoints: number) => {
//   await getProfilePercentage().then(async (res) => {
//     if (res.error) {
//       console.log("Error in getting profile percentage", res.error);
//     } else {
//       // return res.data;
//       if (res.data) {
//         console.log(res.data[0].profilePercentage, "prev percentage");
//         const profilePercentage = res.data[0].profilePercentage
//           ? res.data[0].profilePercentage
//           : 0;
//         console.log("profilePercentage", profilePercentage);
//         console.log("screenPoints", screenPoints);
//         if (screenPoints) {
//           const updatedProfilePercentage =
//             parseInt(profilePercentage) + screenPoints;
//           await updateProfileCompletePercentage(updatedProfilePercentage);
//         }
//       }
//     }
//   });
// };
export const updateProfilePercentage = async (screenPoints: number) => {
  try {
    let res = await getProfilePercentage();

    if (res.error) {
      console.log("Error in getting profile percentage", res.error);
      return;
    }

    if (res.data) {
      let profilePercentage = res.data[0].profilePercentage
        ? parseInt(res.data[0].profilePercentage)
        : 0;

      console.log(res.data[0].profilePercentage, "prev percentage");
      console.log("Initial profilePercentage:", profilePercentage);
      console.log("screenPoints:", screenPoints);

      if (screenPoints) {
        profilePercentage += screenPoints;

        console.log("Updated profilePercentage:", profilePercentage);

        // Update the percentage and refetch updated data
        await updateProfileCompletePercentage(profilePercentage);

        // Refetch the updated profile percentage
        res = await getProfilePercentage();
        if (res.data) {
          profilePercentage = res.data[0].profilePercentage
            ? parseInt(res.data[0].profilePercentage)
            : 0;
          console.log(
            "Refetched profilePercentage after update:",
            profilePercentage
          );
        }
      }
    }
  } catch (error) {
    console.error("Error in updating profile percentage:", error);
  }
};

export const updateProfilePercentageOnEdit = async (
  value: boolean,
  updateValue: boolean,
  percentage: number
) => {
  if (!value) {
    const res = await updateProfilePercentageValue(true, percentage);
    return res?.error ? false : true;
  }

  if (!updateValue) {
    const res = await updateProfilePercentageValue(false, percentage);
    return res?.error ? false : true;
  }

  return false;
};

export const updateProfileSparkPercentageOnEdit = async (
  value: boolean,
  percentage: number
) => {
  if (!value) {
    const res = await updateProfilePercentageValue(true, percentage);
    return res?.error ? false : true;
  }

  return false;
};

export const handlePhoneNumberforSignUp = (text: string) => {
  // Remove any non-digit characters
  // const numbersOnly = text.replace(/\D/g, '');

  const exist94 = text.startsWith('94');
  const existPlus94 = text.startsWith('+94');

  //substring first zero after 94 or +94
  const filterText = exist94
    ? text.substring(2)
    : existPlus94
    ? text.substring(3)
    : text;

  const phoneNumber = filterText.startsWith('0')
    ? filterText.substring(1)
    : filterText;
  return phoneNumber;
};

export const validateEmailOrNot = (email: string) => {
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailPattern.test(email);
};

export const validatePhoneOrNot = (number: string) => {
  const phonePattern = /^(?:\+94|94|0)?7\d{8}$/; ///^\d{1,3}\d{7,14}$/
  return phonePattern.test(number);
};