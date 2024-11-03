import { PERMISSIONS, RESULTS, check, request } from "react-native-permissions";

import Geolocation from "react-native-geolocation-service";
import { GoogleApiKey } from "../../constants";
import { Platform } from "react-native";
import axios from "axios";

export const getLocationPermission = async () => {
  let permissionStatus;
  if (Platform.OS === "ios") {
    // Check current status
    permissionStatus = await check(PERMISSIONS.IOS.LOCATION_WHEN_IN_USE);

    if (permissionStatus !== RESULTS.GRANTED) {
      permissionStatus = await request(PERMISSIONS.IOS.LOCATION_WHEN_IN_USE);
    }
  } else {
    permissionStatus = await check(PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION);

    if (permissionStatus !== RESULTS.GRANTED) {
      permissionStatus = await request(
        PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION
      );
    }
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

export const getCoordinates = async (address: string) => {
  try {
    const response = await axios.get(
      `https://maps.googleapis.com/maps/api/geocode/json?address=${encodeURIComponent(address)}&key=${GoogleApiKey.GOOGLE_API_KEY}`
    );

    if (response.data.status === "OK") {
      const location = response.data.results[0].geometry.location;
      return location;
    } else {
      console.error("Geocoding API error:", response.data.status);
    }
  } catch (error) {
    console.error("Error fetching coordinates:", error);
  }
};

export const getAddressFromCoordinates = async (
  latitude: number,
  longitude: number
) => {
  const url = `https://maps.googleapis.com/maps/api/geocode/json?latlng=${latitude},${longitude}&key=${GoogleApiKey.GOOGLE_API_KEY}`;

  try {
    const response = await fetch(url);
    const data = await response.json();

    if (data.results && data.results.length > 0) {
      if (
        data.results[0].address_components.length > 0 &&
        data.results[0].address_components[2]
      ) {
        return data.results[0].address_components[2].short_name; // Return the third result's formatted address
      } else if (
        data.results[0].address_components.length > 0 &&
        data.results[0].address_components[1]
      ) {
        return data.results[0].address_components[1].short_name;
      }
    } else {
      console.log("No results found");
    }
  } catch (error) {
    console.error("Error fetching location data:", error);
  }
  return null;
};
