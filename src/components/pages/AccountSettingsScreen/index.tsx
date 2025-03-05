import {
  CreateProfileScreenProps,
  ScreenNames,
} from "../../../navigationTypes";
import {
  Dimensions,
  Image,
  ImageBackground,
  Platform,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import React, { FC, useCallback, useState } from "react";
import {
  useFocusEffect,
  useNavigation,
  useRoute,
} from "@react-navigation/native";

import { MainProfileType, ProfilePictureType } from "../../../dataTypes";
import {
  deleteInteractions,
  getProfileDataById,
  getProfilePictureById,
  updateUnmatched,
} from "../../../services/ProfileServices/ProfileService";
import styles from "./styles";
import useGqlQuery from "../../../graphQl/useGqlQuery";
import AccountSettingCard from "../../ui/molecules/AccountSettingCard";
import { SUPER_DISLIKES } from "../../../graphQl/SuperDislike/superDislikes";
import { ActivityIndicator } from "react-native-paper";
import {
  Colors,
  FontFamily,
  FontSize,
  LineHeight,
} from "../../../../globalStyles";
import { UNMATCHED } from "../../../graphQl/UnmatchedUser/unMatches";
import { useToast } from "react-native-toast-notifications";
import ProfilePreviewModal from "../../ui/organisms/ProfilePreviewModal";
import IconF from "react-native-vector-icons/Feather";
import { updateChatBlocked } from "../../../services/ChatServices/ChatService";

const AccountSettingsScreen: FC = () => {
  const navigation =
    useNavigation<
      CreateProfileScreenProps<ScreenNames.AccountSettingsScreen>["navigation"]
    >();

  const toast = useToast();

  const route =
    useRoute<
      CreateProfileScreenProps<ScreenNames.AccountSettingsScreen>["route"]
    >();
  const { isUnmatched, blocked } = route.params as {
    isUnmatched: boolean;
    blocked: boolean | undefined;
  };
  const [userData, setUserDate] = useState<MainProfileType[]>([]);
  const [userPreviewVisible, setUserPreviewVisible] = useState<boolean>(false);
  const [uploadPictures, setUploadPictures] = useState<ProfilePictureType[]>(
    []
  );

  const {
    data: response,
    loading: isLoading,
    refetch,
  } = useGqlQuery(isUnmatched ? UNMATCHED : SUPER_DISLIKES(blocked || false));

  const _response = isUnmatched ? response?.unMatches : response?.superDislikes;

  const fetchUserData = async (id: string) => {
    await getProfileDataById(id).then(async (res) => {
      if (res.error) {
        console.log("Error", res.error);
      } else {
        await fetchUserUploadPictures(id);
        setUserDate(res.data || []);
        setUserPreviewVisible(true);
      }
    });
  };

  const fetchUserUploadPictures = async (id: string) => {
    await getProfilePictureById(id).then((res) => {
      if (res.error) {
        console.log("Error", res.error);
      } else {
        setUploadPictures(res.data || []);
      }
    });
  };

  useFocusEffect(
    useCallback(() => {
      refetch();
    }, [])
  );

  const onViewMore = async (id: string) => {
    await fetchUserData(id);
  };

  const hideProfilePreviewModal = () => {
    setUserPreviewVisible(false);
  };

  const onPress = async (partnerId: string,chatId: string) => {
    if (isUnmatched) {
      const res = await updateUnmatched(chatId, false);
      if (res.error) {
        toast.show("Something went wrong!", {
          type: "danger",
        });
      } else {
        refetch();
        toast.show("Change is updated successfully", {
          type: "success",
        });
      }
    } else {
      {
        const res = await deleteInteractions(partnerId);
        if (res.error) {
          toast.show("Something went wrong!", {
            type: "danger",
          });
        } else {
          if (blocked) {
            const { success, message } = await updateChatBlocked(chatId!, false);
            if (success) {
              refetch();
              toast.show("Change is updated successfully", {
                type: "success",
              });
            } else {
              toast.show(message, {
                type: "danger",
              });
            }
          } else {
            refetch();
            toast.show("Change is updated successfully", {
              type: "success",
            });
          }
        }
      }
    }
  };

  const {
    container,
    gradientView,
    innerGradientView,
    topGradientView,
    headingWrapper,
    heading,
    subHeading,
    navigationWrapper,
    iconView,
    navigationText,
  } = styles();

  const { width, height } = Dimensions.get("screen");
  return (
    <>
      <ImageBackground
        source={require("../../../assets/splash_gradient.png")}
        style={container}
      >
        <View
          style={[
            topGradientView,
            {
              paddingTop: height > 800 ? (Platform.OS === "ios" ? 20 : 10) : 0,
            },
          ]}
        >
          <TouchableOpacity
            style={navigationWrapper}
            onPress={() => navigation.goBack()}
          >
            <IconF
              style={iconView}
              name={"chevron-left"}
              size={20}
              color={Colors.primary600}
            />
            <Text style={navigationText}>Back</Text>
          </TouchableOpacity>

          {!(_response && _response?.data?.length) ? (
            <View style={headingWrapper}>
              <Text style={heading}>
                {isUnmatched
                  ? "No Unmatched Users"
                  : blocked
                    ? "No Blocked Chat"
                    : "No Profiles I didn’t want to see again"}{" "}
                👀
              </Text>
              <Text style={subHeading}>
                {isUnmatched
                  ? `You don't have any unmatched users.`
                  : blocked
                    ? "You don't have any blocked chat."
                    : `You don't have any profiles you didn't want to see again.`}
              </Text>
            </View>
          ) : (
            <View style={headingWrapper}>
              <Text style={heading}>
                {isUnmatched
                  ? `Unmatched Users`
                  : blocked
                    ? "Blocked Chat"
                    : `Profiles I didn’t want to see again`}
              </Text>
              <Text style={subHeading}>
                {isUnmatched
                  ? `You've unmatched these Users during your chats.`
                  : blocked
                    ? "You've blocked these Users during your chats."
                    : `You've Super Disliked these Users during browsing your profile suggestions.`}
              </Text>
            </View>
          )}
          <View style={{ flex: 6 }}>
            {isLoading ? (
              _response && (
                <ActivityIndicator
                  style={{
                    alignSelf: "center",
                    justifyContent: "center",
                    flex: 8,
                  }}
                  size="large"
                  animating={true}
                  color={Colors.primary000}
                />
              )
            ) : (
              <ScrollView
                showsVerticalScrollIndicator={false}
                style={{ flexGrow: 1 }}
              >
                {_response &&
                  _response?.data?.length > 0 &&
                  _response?.data?.map((profile: any) => (
                    <AccountSettingCard
                      key={profile.id}
                      id={profile.id}
                      chatId={profile?.chatId}
                      isUnmatched={isUnmatched}
                      displayName={profile.displayName}
                      dateOfBirth={profile.dateOfBirth}
                      bio={profile.bio}
                      percentage={profile.profilePercentage}
                      btnTitle={
                        isUnmatched
                          ? "Revive Unmatch"
                          : blocked
                            ? "Unblock Chat"
                            : "Undo Super Dislike"
                      }
                      onPress={onPress}
                      onViewMore={onViewMore}
                    />
                  ))}
              </ScrollView>
            )}
          </View>
        </View>
        <ProfilePreviewModal
          visible={userPreviewVisible}
          hideModal={hideProfilePreviewModal}
          profileData={userData}
          uploadPictures={uploadPictures}
        />
      </ImageBackground>
    </>
  );
};

export default AccountSettingsScreen;
