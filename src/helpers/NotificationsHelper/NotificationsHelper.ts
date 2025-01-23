import { PermissionsAndroid, Platform } from "react-native";

import AsyncStorage from "@react-native-async-storage/async-storage";
import messaging from "@react-native-firebase/messaging";

export const checkPermission = async () => {
  if (Platform.OS === "android") {
    try {
      await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS
      );
    } catch (error) {
      console.error("Permission error", error);
    }
  } else {
    console.log("IOS");
  }
};

export const requestNotificationPermission = async () => {
  if (Platform.OS === "android") {
    try {
      PermissionsAndroid.check("android.permission.POST_NOTIFICATIONS")
        .then((response) => {
          if (!response) {
            PermissionsAndroid.request(
              "android.permission.POST_NOTIFICATIONS",
              {
                title: "Notification",
                message:
                  "App needs access to your notification " +
                  "so you can get Updates",
                buttonNeutral: "Ask Me Later",
                buttonNegative: "Cancel",
                buttonPositive: "OK",
              }
            );
          }
        })
        .catch((err) => {
          console.log("Notification Error=====>", err);
        });
    } catch (err) {
      console.log(err);
    }
  } else {
    console.log("IOS");
  }
};

export const requestUserPermission = async () => {
  const authStatus = await messaging().requestPermission();
  console.log("Auth status", authStatus);
  return (
    authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
    authStatus === messaging.AuthorizationStatus.PROVISIONAL
  );
};

export const getFcmToken = async () => {
  let fcmToken = await AsyncStorage.getItem("fcmToken");
  console.log("Old FCM token", fcmToken);
  if (!fcmToken) {
    checkPermission();
    if (await requestUserPermission()) {
      try {
        fcmToken = await messaging().getToken();
        if (fcmToken) {
          console.log("New FCM:", fcmToken);
          await AsyncStorage.setItem("fcmToken", fcmToken);
        }
      } catch (error) {
        console.log(error);
      }
    } else {
      console.log("Not Authorized");
    }
  }
};

export const remoteMessageListener = async () => {
  messaging()
    .getInitialNotification()
    .then(async (remoteMessage) => {
      if (remoteMessage) {
        console.log("Initial Notification", remoteMessage);
      }
    });

  messaging().onNotificationOpenedApp(async (remoteMessage) => {
    if (remoteMessage) {
      console.log("Notification opened", remoteMessage);
    }
  });

  messaging().setBackgroundMessageHandler(async (remoteMessage) => {
    console.log("Background message", remoteMessage);
  });

  const unsubscribe = messaging().onMessage(async (remoteMessage) => {
    console.log("Foreground message", JSON.stringify(remoteMessage));
  });

  return unsubscribe;
};
