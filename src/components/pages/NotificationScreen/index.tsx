import {
  CreateProfileScreenProps,
  ScreenNames,
} from "../../../navigationTypes";
import { Image, ScrollView, Text, TouchableOpacity, View } from "react-native";
import { FC, useCallback, useState } from "react";

import { Colors } from "../../../../globalStyles";
import IconF from "react-native-vector-icons/Feather";
import styles from "./styles";
import {
  CommonActions,
  useFocusEffect,
  useNavigation,
} from "@react-navigation/native";
import { useToast } from "react-native-toast-notifications";
import {
  getNotificationData,
  getProfileData,
  getProfileSettings,
  readNotification,
  updateImageBlur,
} from "../../../services/ProfileServices/ProfileService";
import { useGlobalContext } from "../../../context/globalStore";
import { NotificationDataType, NotificationType } from "../../../dataTypes";

const NotificationScreen: FC = () => {
  const { clear } = useGlobalContext();
  const [notification, setNotification] = useState<NotificationDataType[]>([]);
  const [page, setPage] = useState<number>(1);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const navigation =
    useNavigation<
      CreateProfileScreenProps<ScreenNames.NotificationScreen>["navigation"]
    >();

  const {
    container,
    gradientView,
    innerGradientView,
    topGradientView,
    headingWrapper,
    heading,
    navigationWrapper,
    navigationText,
    iconView,
    primaryIconWrapper,
    logOutText,
    subHeading,
    accountItemWrapper,
    accountItemTitleWrapper,
    accountItemIconWrapper,
    whiteBorder,
    itemDescription,
    toggleView,
  } = styles();

  const fetchNotification = async (page: number) => {
    const { data, error } = await getProfileSettings();
    if (error) {
      console.log("fetch profile settings", error);
    } else {
      let list = [];
      if (data.profileId) {
        list = [
          data.matchOnline && NotificationType.NewMatch,
          data.newMessage && NotificationType.NewMessage,
          data.newProfileView && NotificationType.NewProfileView,
          data.newMatch && NotificationType.NewMatch,
          data.dailySuggestionUpdate && NotificationType.DailySuggestionUpdate,
          data.membershipOffer && NotificationType.MembershipOffer,
        ].filter(Boolean);
      } else {
        list = [
          NotificationType.NewMatch,
          NotificationType.NewMessage,
          NotificationType.NewProfileView,
          NotificationType.NewMatch,
          NotificationType.DailySuggestionUpdate,
          NotificationType.MembershipOffer,
        ];
      }

      setIsLoading(true);
      await getNotificationData(list, page).then((res) => {
        if (res.error) {
          console.log("Error", res.error);
        } else {
          if (page === 1) {
            setNotification(res.data || []);
          } else {
            setNotification((prev) => [...prev, ...(res.data || [])]);
          }
        }
      });
      setIsLoading(false);
    }
  };

  const handleLoadMore = () => {
    if (!isLoading) {
      setPage((prev) => prev + 1);
    }
  };

  useFocusEffect(
    useCallback(() => {
      fetchNotification(page);
    }, [page])
  );

  return (
    <View style={container}>
      <View style={gradientView}>
        <Image
          style={innerGradientView}
          resizeMode="cover"
          source={require("../../../assets/splash_gradient.png")}
        />
      </View>
      <View style={topGradientView}>
        <View style={{ flex: 1 }}>
          <TouchableOpacity
            style={navigationWrapper}
            onPress={async () => {
              await readNotification();
              navigation.goBack();
            }}
          >
            <IconF
              style={iconView}
              name={"chevron-left"}
              size={20}
              color={Colors.primary600}
            />
            <Text style={navigationText}>Back</Text>
          </TouchableOpacity>
        </View>
        <View style={headingWrapper}>
          <Text style={heading}>Notification</Text>
        </View>
        {notification.length > 0 ? (
          <ScrollView
            showsVerticalScrollIndicator={false}
            showsHorizontalScrollIndicator={false}
            onScroll={({ nativeEvent }) => {
              const { layoutMeasurement, contentOffset, contentSize } =
                nativeEvent;
              const isEndReached =
                layoutMeasurement.height + contentOffset.y >=
                contentSize.height - 20;
              if (isEndReached) {
                handleLoadMore();
              }
            }}
            scrollEventThrottle={400}
          >
            {notification.map((item) => (
              <Text key={item.id} style={subHeading}>
                {item.body}
              </Text>
            ))}
            {isLoading && (
              <View style={{ padding: 20, alignItems: "center" }}>
                <Text style={subHeading}>Loading...</Text>
              </View>
            )}
          </ScrollView>
        ) : (
          <View
            style={{ flex: 1, justifyContent: "center", alignItems: "center" }}
          >
            <Text style={subHeading}>No notifications yet</Text>
          </View>
        )}
      </View>
    </View>
  );
};

export default NotificationScreen;
