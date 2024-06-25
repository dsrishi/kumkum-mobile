import {
  PERMISSIONS,
  PermissionStatus,
  RESULTS,
  check,
  request,
} from "react-native-permissions";

import { Platform } from "react-native";

export enum PermissionTypes {
  GALLERY = "gallery",
  CAMERA = "camera",
}

const photoLibraryPermission =
  Platform.OS === "ios"
    ? PERMISSIONS.IOS.PHOTO_LIBRARY
    : PERMISSIONS.ANDROID.READ_MEDIA_IMAGES;
const cameraPermission =
  Platform.OS === "ios" ? PERMISSIONS.IOS.CAMERA : PERMISSIONS.ANDROID.CAMERA;

const checkPermission = async (
  typeOfPermission: PermissionTypes
): Promise<PermissionStatus | null> => {
  try {
    return await check(
      typeOfPermission === PermissionTypes.GALLERY
        ? photoLibraryPermission
        : cameraPermission
    );
  } catch (error) {
    console.error("Error checking permission: ", error);
    return null;
  }
};
const requestPermission = async (
  typeOfPermission: PermissionTypes
): Promise<PermissionStatus | null> => {
  try {
    return await request(
      typeOfPermission === PermissionTypes.GALLERY
        ? photoLibraryPermission
        : cameraPermission
    );
  } catch (error) {
    console.error("Error requesting photo permission: ", error);
    return null;
  }
};

//Requesting permission part is done, need to go through the mockups to see how to use camera and gallery.
//Can't implement the given design since the library it self has the design when selecting and cropping the image.
//NEED A REDESIGN FOR THIS PART.
