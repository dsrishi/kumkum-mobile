import ImagePicker, { Image } from "react-native-image-crop-picker";
import {
  PERMISSIONS,
  PermissionStatus,
  RESULTS,
  check,
  request,
  openSettings,
} from "react-native-permissions";

import { Platform, Alert } from "react-native";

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

const navigateToAppSettings = async (permissionType: PermissionTypes): Promise<void> => {
  const permissionName = permissionType === PermissionTypes.GALLERY ? "gallery" : "camera";
  
  Alert.alert(
    "Permission Required",
    `${permissionName} permission is required. Would you like to open settings to grant permission?`,
    [
      {
        text: "Cancel",
        style: "cancel"
      },
      {
        text: "Open Settings",
        onPress: async () => {
          await openSettings();
        }
      }
    ],
    { cancelable: false }
  );
};

export const getProfileImageFromGallery = async (): Promise<
  Image | undefined
> => {
  let permissionStatus = await checkPermission(PermissionTypes.GALLERY);

  if (permissionStatus === RESULTS.DENIED) {
    permissionStatus = await requestPermission(PermissionTypes.GALLERY);
  }

  if (
    permissionStatus === RESULTS.GRANTED ||
    permissionStatus === RESULTS.UNAVAILABLE ||
    permissionStatus === RESULTS.LIMITED
  ) {
    try {
      const result = await ImagePicker.openPicker({
        mediaType: "photo",
        includeBase64: true,
        compressImageMaxHeight: 600,
        compressImageMaxWidth: 600,
        cropping: true,
        compressImageQuality: 0.8,
        forceJpg: false,
        compressImageFileType: 'png',
        cropperAspectRatioWidth: 1,
        cropperAspectRatioHeight: 1,
      });
      return result;
    } catch (error) {
      console.error("Error opening gallery picker: ", error);
      return undefined;
    }
  } else if (permissionStatus === RESULTS.BLOCKED || permissionStatus === RESULTS.DENIED) {
    console.log("Permission is blocked or denied");
    navigateToAppSettings(PermissionTypes.GALLERY);
    return undefined;
  }
  return undefined;
};

export const getProfileImageFromCamera = async (): Promise<
  Image | undefined
> => {
  let permissionStatus = await checkPermission(PermissionTypes.CAMERA);

  if (permissionStatus === RESULTS.DENIED) {
    permissionStatus = await requestPermission(PermissionTypes.CAMERA);
  }

  if (
    permissionStatus === RESULTS.GRANTED ||
    permissionStatus === RESULTS.UNAVAILABLE ||
    permissionStatus === RESULTS.LIMITED
  ) {
    try {
      const result = await ImagePicker.openCamera({
        mediaType: "photo",
        includeBase64: true,
        compressImageMaxHeight: 600,
        compressImageMaxWidth: 600,
        cropping: true,
        compressImageQuality: 0.8,
        useFrontCamera: true,
        forceJpg: false,
        compressImageFileType: 'png',
        cropperAspectRatioWidth: 1,
        cropperAspectRatioHeight: 1,
      });
      return result;
    } catch (error) {
      console.error("Error opening camera: ", error);
      return undefined;
    }
  } else if (permissionStatus === RESULTS.BLOCKED || permissionStatus === RESULTS.DENIED) {
    console.log("Permission is blocked or denied");
    navigateToAppSettings(PermissionTypes.CAMERA);
    return undefined;
  }
  return undefined;
};
