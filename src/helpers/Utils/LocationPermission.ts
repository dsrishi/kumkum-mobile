import { Platform } from 'react-native';
import { check, request, PERMISSIONS, RESULTS } from 'react-native-permissions';

async function requestLocationPermission() {
  try {
    const result = await request(
      Platform.OS === 'ios'
        ? PERMISSIONS.IOS.LOCATION_WHEN_IN_USE
        : PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION
    );

    if (result === RESULTS.GRANTED) {
      return true;
    } else {
      return false
    }
  } catch (error) {
    console.error('Error requesting location permission:', error);
    return false
  }
}

export default requestLocationPermission;
