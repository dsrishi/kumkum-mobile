import ImagePicker, { Image } from "react-native-image-crop-picker";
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

export const getProfileImageFromGallery = async (): Promise<
  Image | undefined
> => {
  const permissionStatus = await checkPermission(PermissionTypes.GALLERY);

  if (
    permissionStatus === RESULTS.GRANTED ||
    permissionStatus === RESULTS.UNAVAILABLE ||
    permissionStatus === RESULTS.LIMITED
  ) {
    await requestPermission(PermissionTypes.GALLERY);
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
    return await Promise.resolve(result).then((response) => {
      return response;
    });
  } else if (permissionStatus === RESULTS.DENIED) {
    await requestPermission(PermissionTypes.GALLERY);
  } else if (permissionStatus === RESULTS.BLOCKED) {
    console.log("Permission is blocked");
  }
};

export const getProfileImageFromCamera = async () => {
  const permissionStatus = await checkPermission(PermissionTypes.CAMERA);

  if (
    permissionStatus === RESULTS.GRANTED ||
    permissionStatus === RESULTS.UNAVAILABLE ||
    permissionStatus === RESULTS.LIMITED
  ) {
    await requestPermission(PermissionTypes.CAMERA);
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
    return await Promise.resolve(result).then((response) => {
      return response;
    });
  } else if (permissionStatus === RESULTS.DENIED) {
    await requestPermission(PermissionTypes.CAMERA);
  } else if (permissionStatus === RESULTS.BLOCKED) {
    console.log("Permission is blocked");
  }
};
