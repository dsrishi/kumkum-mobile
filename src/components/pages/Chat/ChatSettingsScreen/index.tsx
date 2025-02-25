import {
  BottomNavigationScreenProps,
  ScreenNames,
} from "../../../../navigationTypes";
import { ChatRoom, MainProfileType } from "../../../../dataTypes";
import {
  Image,
  ScrollView,
  Switch,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import React, { FC, useEffect, useState } from "react";
import { useNavigation, useRoute } from "@react-navigation/native";

import CircularProgressBar from "../../../ui/molecules/CircularProgressBar";
import { Colors } from "../../../../../globalStyles";
import IconA from "react-native-vector-icons/AntDesign";
import IconF from "react-native-vector-icons/Feather";
import IconM from "react-native-vector-icons/MaterialCommunityIcons";
import IconMI from "react-native-vector-icons/MaterialIcons";
import ProfileDetailsSection from "../../../ui/molecules/ProfileDetailsSection";
import {
  createOrUpdateSettings,
  createOrUpdateUserChatSettings,
  getChatUserSettings,
  getProfileDataById,
  getProfileSettings,
} from "../../../../services/ProfileServices/ProfileService";
import styles from "./styles";
import {
  deleteChat,
  updateChatBlockReason,
  updateChatUnMatched,
} from "../../../../services/ChatServices/ChatService";
import { useToast } from "react-native-toast-notifications";
import WarningModal from "../../../ui/organisms/WarningModal";
import UnmatchedUserModal from "../../../ui/organisms/UnmatchedUserModal";

const ChatSettingsScreen: FC = () => {
  const navigation =
    useNavigation<
      BottomNavigationScreenProps<ScreenNames.ChatSettingsScreen>["navigation"]
    >();
  const route =
    useRoute<
      BottomNavigationScreenProps<ScreenNames.ChatSettingsScreen>["route"]
    >();

  const toast = useToast();

  const [profileData, setProfileData] = useState<MainProfileType[]>([]);

  const { chatDetails, unmatched } = route.params as {
    chatDetails: ChatRoom;
    unmatched: boolean;
  };

  const [chatActiveStatus, setChatActiveStatus] = useState<boolean>(true);
  const [chatEnableRead, setChatEnableRead] = useState<boolean>(true);
  const [chatEnableNotification, setChatEnableNotification] =
    useState<boolean>(true);

  const [isDeleteChatModalVisible, setIsDeleteChatModalVisible] =
    useState(false);

  const [unmatchedUserModalVisible, setUnmatchedUserModalVisible] =
    useState(false);

  const handleNotificationSettings = async (type: string, value: boolean) => {
    const { data, error } = await createOrUpdateUserChatSettings(
      chatDetails?.chatId?.toString(),
      type,
      value
    );
    if (error) {
      console.log("Error", error);
    }
  };

  const fetchUserChatSetting = async () => {
    const { data, error } = await getChatUserSettings(
      chatDetails?.chatId?.toString()
    );
    if (error) {
      console.log("fetch profile settings", error);
    } else {
      if (data && data[0].id) {
        setChatActiveStatus(data[0]?.chatActiveStatus);
        setChatEnableRead(data[0]?.chatEnableRead);
        setChatEnableNotification(data[0]?.chatEnableNotification);
      }
    }
  };

  const fetchProfileData = async () => {
    await getProfileDataById(chatDetails.partner.id).then((res) => {
      if (res.error) {
        console.log("Error", res.error);
      } else {
        setProfileData(res.data || []);
      }
    });
  };

  const onUpdateChatUnMatched = async (reason: string) => {
    const { success, message } = await updateChatUnMatched(
      chatDetails?.chatId?.toString(),
      !unmatched
    );
    if (success) {
      if (reason) {
        const updateChatBlockReasonResponse = await updateChatBlockReason(
          chatDetails?.chatId?.toString(),
          chatDetails?.partner?.id?.toString(),
          reason
        );
        if (updateChatBlockReasonResponse?.success) {
          toast.show(message, {
            type: "success",
          });
        } else {
          toast.show(updateChatBlockReasonResponse?.message, {
            type: "danger",
          });
        }
      } else {
        toast.show(message, {
          type: "success",
        });
      }

      navigation.navigate(ScreenNames.ChatMainScreen);
    } else {
      toast.show(message, {
        type: "danger",
      });
    }
  };

  useEffect(() => {
    fetchProfileData();
    fetchUserChatSetting();
  }, []);

  const deleteUserChat = async () => {
    const { success, message } = await deleteChat(
      chatDetails?.chatId?.toString()
    );
    if (success) {
      toast.show(message, {
        type: "success",
      });
      navigation.navigate(ScreenNames.ChatMainScreen);
    } else {
      toast.show(message, {
        type: "danger",
      });
    }
  };

  const closeDeleteChatModal = () => {
    setIsDeleteChatModalVisible(false);
  };

  const closeUnmatchModal = () => {
    setUnmatchedUserModalVisible(false);
  };
  const {
    container,
    gradientView,
    innerGradientView,
    topGradientView,
    profileImageSection,
    profileNameText,
    profileDetailsSection,
    navigationText,
    iconView,
    navigationWrapper,
    profileTaskWrapper,
    profileTaskContentWrapper,
    profileTaskHeading,
    profileTaskSubText,
    iconWrapper,
    profileTaskIconWrapper,
    toggleView,
    chatActionWrapper,
    whiteBorder,
    actionText,
    actionIconView,
  } = styles();
  return (
    <View style={container}>
      <View style={gradientView}>
        <Image
          style={innerGradientView}
          resizeMode="cover"
          source={require("../../../../assets/splash_gradient.png")}
        />
      </View>
      <View style={topGradientView}>
        <View style={{ flex: 1 }}>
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
            <Text style={navigationText}>Back to Chat</Text>
          </TouchableOpacity>
        </View>
        <View style={profileImageSection}>
          <View style={{ alignSelf: "center" }}>
            <CircularProgressBar
              progress={profileData[0]?.profilePercentage || 0}
              size={100}
              imageSource={{
                uri:
                  String(
                    chatDetails.partner.profile_pictures[
                      chatDetails.partner.profile_pictures.length - 1
                    ].blobUrl
                  ) || "",
              }}
            />
          </View>
          <Text style={profileNameText}>{chatDetails.partner.displayName}</Text>
        </View>
        <View style={{ flex: 6, marginTop: 140 }}>
          <ScrollView
            showsVerticalScrollIndicator={false}
            style={{ bottom: 80 }}
          >
            <View style={profileDetailsSection}>
              <ProfileDetailsSection
                isHideUserAuth={true}
                profileDetails={profileData[0]}
              />
            </View>
            <View style={{ flex: 1 }}>
              <View style={profileTaskWrapper}>
                <View style={profileTaskContentWrapper}>
                  <Text style={profileTaskHeading}>Shared Media</Text>
                  <Text style={profileTaskSubText}>
                    Browse all the images and videos shared in this chat
                  </Text>
                </View>
                <View style={profileTaskIconWrapper}>
                  <TouchableOpacity style={iconWrapper}>
                    <IconF
                      name="arrow-up-right"
                      size={20}
                      color={Colors.primary000}
                    />
                  </TouchableOpacity>
                </View>
              </View>
              <View style={profileTaskWrapper}>
                <View style={profileTaskContentWrapper}>
                  <Text style={profileTaskHeading}>Show Active Status</Text>
                  <Text style={profileTaskSubText}>
                    By turning this on your activity will be shown to others and
                    you can see theirs.
                  </Text>
                </View>
                <View style={profileTaskIconWrapper}>
                  <Switch
                    value={chatActiveStatus}
                    onValueChange={(value) => {
                      setChatActiveStatus(value),
                        handleNotificationSettings("chatActiveStatus", value);
                    }}
                    thumbColor={"#575757"}
                    trackColor={{
                      false: Colors.primary600,
                      true: Colors.primary1100,
                    }}
                    style={[toggleView, { marginLeft: 10 }]}
                  />
                </View>
              </View>
              <View style={profileTaskWrapper}>
                <View style={profileTaskContentWrapper}>
                  <Text style={profileTaskHeading}>Enable Read Receipts</Text>
                  <Text style={profileTaskSubText}>
                    Turn on to see if your messages have been read. Others will
                    have the same privilege.
                  </Text>
                </View>
                <View style={profileTaskIconWrapper}>
                  <Switch
                    value={chatEnableRead}
                    onValueChange={(value) => {
                      setChatEnableRead(value),
                        handleNotificationSettings("chatEnableRead", value);
                    }}
                    thumbColor={"#575757"}
                    trackColor={{
                      false: Colors.primary600,
                      true: Colors.primary1100,
                    }}
                    style={[toggleView, { marginLeft: 10 }]}
                  />
                </View>
              </View>
              <View style={profileTaskWrapper}>
                <View style={profileTaskContentWrapper}>
                  <Text style={profileTaskHeading}>Enable Notifications</Text>
                </View>
                <View style={profileTaskIconWrapper}>
                  <Switch
                    value={chatEnableNotification}
                    onValueChange={(value) => {
                      setChatEnableNotification(value),
                        handleNotificationSettings(
                          "chatEnableNotification",
                          value
                        );
                    }}
                    thumbColor={"#575757"}
                    trackColor={{
                      false: Colors.primary600,
                      true: Colors.primary1100,
                    }}
                    style={[toggleView, { marginLeft: 10 }]}
                  />
                </View>
              </View>
            </View>
            <View style={{ flex: 1, marginTop: 20 }}>
              <View>
                <TouchableOpacity style={chatActionWrapper}>
                  <IconA
                    style={actionIconView}
                    name={"delete"}
                    size={20}
                    color={Colors.secondary300}
                  />
                  <Text
                    style={actionText}
                    onPress={() => setIsDeleteChatModalVisible(true)}
                  >
                    Delete Chat
                  </Text>
                </TouchableOpacity>
                <View style={whiteBorder} />
                <TouchableOpacity
                  onPress={() => setUnmatchedUserModalVisible(true)}
                  style={chatActionWrapper}
                >
                  <IconM
                    style={actionIconView}
                    name={!unmatched ? "heart-broken" : "heart"}
                    size={20}
                    color={Colors.secondary300}
                  />
                  <Text style={actionText}>
                    {!unmatched ? "Block User" : "Unblock User"}
                  </Text>
                </TouchableOpacity>
                <View style={whiteBorder} />
                {/* <TouchableOpacity style={chatActionWrapper}>
                  <IconMI
                    style={actionIconView}
                    name={"report-gmailerrorred"}
                    size={20}
                    color={Colors.secondary300}
                  />
                  <Text style={actionText}>Report Account</Text>
                </TouchableOpacity> */}
              </View>
            </View>
          </ScrollView>
        </View>
      </View>

      <WarningModal
        visible={isDeleteChatModalVisible}
        hideModal={closeDeleteChatModal}
        onPressButton={deleteUserChat}
        title={"Are You Sure You Want to Delete the Chat ?"}
        descriptionValue={
          "Deleting this chat will remove all  messages with " +
          chatDetails?.partner?.displayName.toString() +
          " permanently."
        }
        descriptionValue2="However, you can still receive their messages and can message them again in the future without any issues."
        buttonTitle={"Yes, Delete"}
        skipTextEnabled={true}
        skipTextValue={"Cancel"}
        onPressSkip={closeDeleteChatModal}
        isCloseIconVisible={false}
      />

      <UnmatchedUserModal
        visible={unmatchedUserModalVisible}
        hideModal={closeUnmatchModal}
        onPressButton={onUpdateChatUnMatched}
        onPressSkip={closeUnmatchModal}
        unmatched={unmatched}
        patnerName={chatDetails?.partner?.displayName.toString()}
      />
    </View>
  );
};

export default ChatSettingsScreen;
