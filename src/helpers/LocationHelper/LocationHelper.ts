import { PERMISSIONS, RESULTS, check, request } from "react-native-permissions";

import Geolocation from "react-native-geolocation-service";
import { LocationType } from "../../dataTypes";
import { Platform } from "react-native";

export const getLocationPermission = async () => {
  let permissionStatus;
  if (Platform.OS === "ios") {
    permissionStatus = await request(PERMISSIONS.IOS.LOCATION_WHEN_IN_USE);
  } else {
    permissionStatus = await request(PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION);
  }

  if (permissionStatus === RESULTS.GRANTED) {
    return true;
  } else {
    console.log("Location permission denied");
    return false;
  }
};

export const getCurrentLocation = () => {
  return new Promise((resolve, reject) => {
    Geolocation.getCurrentPosition(
      (position) => {
        resolve(position);
      },
      (error) => {
        reject(error);
      },
      { enableHighAccuracy: true, timeout: 15000, maximumAge: 10000 }
    );
  });
};

export const fetchLocation = async () => {
  const hasPermission = await getLocationPermission();
  if (hasPermission) {
    try {
      const location = await getCurrentLocation();
      return location;
    } catch (error) {
      console.log("Error in fetching location", error);
      return null;
    }
  }
  return null;
};
