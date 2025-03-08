import {
  BottomNavigationScreenProps,
  ScreenNames,
} from "../../../../navigationTypes";
import { ChatRoom, MainProfileType, ReportEnum } from "../../../../dataTypes";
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
import { Colors, FontFamily, FontSize } from "../../../../../globalStyles";
import IconA from "react-native-vector-icons/AntDesign";
import IconF from "react-native-vector-icons/Feather";
import IconM from "react-native-vector-icons/MaterialCommunityIcons";
import IconMI from "react-native-vector-icons/MaterialIcons";
import ProfileDetailsSection from "../../../ui/molecules/ProfileDetailsSection";
import {
  addBlockReason,
  createOrUpdateSettings,
  createOrUpdateUserChatSettings,
  getChatUserSettings,
  getProfileDataById,
  getProfileSettings,
  updateBlockReasonByUserId,
  updateBlockUser,
} from "../../../../services/ProfileServices/ProfileService";
import styles from "./styles";
import {
  deleteChat,
  updateChatBlocked,
  updateChatUnMatched,
} from "../../../../services/ChatServices/ChatService";
import { useToast } from "react-native-toast-notifications";
import WarningModal from "../../../ui/organisms/WarningModal";
import BlockUserModal from "../../../ui/organisms/BlockUserModal";
import { RadioButton } from "react-native-paper";
import DTextInput from "../../../ui/atoms/DTextInput";
import { InteractionType } from "../../../../constants";
import useGqlMutation from "../../../../graphQl/useGqlMutations";
import { CREATE_INTERACTION } from "../../../../graphQl/MatchQueries/createInteraction";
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

  const { chatDetails, unmatched, isBlocked } = route.params as {
    chatDetails: ChatRoom;
    unmatched: boolean;
    isBlocked: boolean;
  };

  const [chatActiveStatus, setChatActiveStatus] = useState<boolean>(true);
  const [chatEnableRead, setChatEnableRead] = useState<boolean>(true);
  const [chatEnableNotification, setChatEnableNotification] =
    useState<boolean>(true);

  const [isDeleteChatModalVisible, setIsDeleteChatModalVisible] =
    useState(false);

  const [unmatchedUserModalVisible, setUnmatchedUserModalVisible] =
    useState(false);

  const [blockModalVisible, setBlockModalVisible] = useState(false);
  const [reason, setReason] = useState<ReportEnum | null>(null);
  const [reportDescription, setReportDescription] = useState("");

  const [checked, setChecked] = useState("");

  const [modalBlockVisible, setModalBlockVisible] = useState(false);

  

  const reasonInputText = (
    <View
      style={{
        paddingTop: 0,
        paddingBottom: 25,
        paddingHorizontal: 40,
        flexDirection: "column",
      }}
    >
      <View
        style={{
          flexDirection: "row",
          marginBottom: 10,
        }}
      >
        <RadioButton.Android
          value="child_safety_concerns"
          status={checked === "child_safety_concerns" ? "checked" : "unchecked"}
          onPress={() => {
            setChecked("child_safety_concerns");
            setReason(ReportEnum.CHILD_SAFETY_CONCERNS);
            setReportDescription("Child safety concerns");
          }}
          color={Colors.primary300}
          uncheckedColor={Colors.primary600}
        />
        <Text
          style={{
            color: Colors.primary300,
            fontSize: FontSize.sizeSmall,
            fontFamily: FontFamily.interRegular,
            fontWeight: "400",
            paddingLeft: 10,
            alignSelf: "center",
          }}
        >
          Child safety concerns
        </Text>
      </View>

      <View
        style={{
          flexDirection: "row",
          marginBottom: 10,
        }}
      >
        <RadioButton.Android
          value="harassment_or_inappropriate_behavior"
          status={
            checked === "harassment_or_inappropriate_behavior"
              ? "checked"
              : "unchecked"
          }
          onPress={() => {
            setChecked("harassment_or_inappropriate_behavior");
            setReason(ReportEnum.HARASSMENT_OR_INAPPROPRIATE);
            setReportDescription("Harassment or Inappropriate behavior");
          }}
          color={Colors.primary300}
          uncheckedColor={Colors.primary600}
        />
        <Text
          style={{
            color: Colors.primary300,
            fontSize: FontSize.sizeSmall,
            fontFamily: FontFamily.interRegular,
            fontWeight: "400",
            paddingLeft: 10,
            alignSelf: "center",
          }}
        >
          Harassment or Inappropriate behavior
        </Text>
      </View>

      <View
        style={{
          flexDirection: "row",
          marginBottom: 10,
        }}
      >
        <RadioButton.Android
          value="fake_profiles_or_misrepresentation"
          status={
            checked === "fake_profiles_or_misrepresentation"
              ? "checked"
              : "unchecked"
          }
          onPress={() => {
            setChecked("fake_profiles_or_misrepresentation");
            setReason(ReportEnum.FAKE_PROFILE_OR_MISREPRESENTATION);
            setReportDescription("Fake profiles or misrepresentation");
          }}
          color={Colors.primary300}
          uncheckedColor={Colors.primary600}
        />
        <Text
          style={{
            color: Colors.primary300,
            fontSize: FontSize.sizeSmall,
            fontFamily: FontFamily.interRegular,
            fontWeight: "400",
            paddingLeft: 10,
            alignSelf: "center",
          }}
        >
          Fake profiles or misrepresentation
        </Text>
      </View>

      <View
        style={{
          flexDirection: "row",
          marginBottom: 10,
        }}
      >
        <RadioButton.Android
          value="other"
          status={checked === "other" ? "checked" : "unchecked"}
          onPress={() => {
            setChecked("other");
            setReportDescription("");
            setReason(ReportEnum.OTHER);
          }}
          color={Colors.primary300}
          uncheckedColor={Colors.primary600}
        />

        <Text
          style={{
            color: Colors.primary300,
            fontSize: FontSize.sizeSmall,
            fontFamily: FontFamily.interRegular,
            fontWeight: "400",
            paddingLeft: 10,
            alignSelf: "center",
          }}
        >
          Others
        </Text>
      </View>

      {checked === "other" && (
        <DTextInput
          placeholder="Describe the reason"
          value={reportDescription}
          onChangeText={(text) => setReportDescription(text)}
          placeholderTextColor={Colors.primary600}
        />
      )}
    </View>
  );

  const [
    interaction,
    { loading, data: interactionData, error: interactionError, reset },
  ] = useGqlMutation(CREATE_INTERACTION);

  const handleReportUser = async () => {
    try {
      if (!reason) {
        toast.show("Please select a reason to report", {
          type: "error",
        });
        return;
      }

      if (reason === ReportEnum.OTHER && !reportDescription) {
        toast.show("Please describe the reason to report", {
          type: "error",
        });
        return;
      }
      const { error } = await addBlockReason(
        chatDetails?.partner?.id.toString(),
        reportDescription,
        reason!
      );
      if (error) {
        console.log("Error in updating block reason", error);
      } else {
        toast.show("User Reported Successfully", {
          type: "success",
        });
        onCloseBlockReson();
      }
    } catch (error) {
      console.error(error);
    }
  };

  const handleReportAndBlock = async () => {
    try {
      if (!loading && !interactionError) {
        const variables = {
          createInteractionInput: {
            partnerId: chatDetails?.partner?.id.toString(),
            interactionType: InteractionType.SUPER_DISLIKE,
            matchedPercentage: 0,
          },
        };
        await interaction({
          variables,
        }).then(async (res) => {
          if (res.data && res?.data?.createInteraction?.success) {
            const { error } = await updateBlockUser(
              chatDetails?.partner?.id.toString(),
              true
            );
            if (error) {
              console.log("Error in updating block reason", error);
            } else {
              toast.show("User Blocked Successfully", {
                type: "success",
              });
              onCloseBlockReson();
            }
          } else {
            toast.show("Something went wrong!, try again later", {
              type: "danger",
            });
          }
        });
      }
    } catch (error) {
      console.error(error);
    }
  };

  const onCloseBlockReson = () => {
    setBlockModalVisible(false);
    setReason(null);
    setReportDescription("");
    setChecked("");
  };

  const closeBlockedUser = () => {
    setModalBlockVisible(false);
  };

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

  const onUpdateChatUnMatched = async () => {
    const { success, message } = await updateChatUnMatched(
      chatDetails?.chatId?.toString(),
      !unmatched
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

  const onUpdateBlockChat = async () => {
    const { success, message } = await updateChatBlocked(
      chatDetails?.chatId?.toString(),
      !isBlocked
    );
    if (success) {
      await handleReportAndBlock();
      // toast.show(message, {
      //   type: "success",
      // });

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
        <View style={{ flex: 6, marginTop: 60 }}>
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ flexGrow: 1 }}
          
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
                  <TouchableOpacity style={iconWrapper} 
                  onPress={() =>{
                    navigation.navigate(ScreenNames.MediaGalleryScreen, {
                      chatId: chatDetails?.chatId.toString(),
                      partnerId: chatDetails?.partner?.id.toString(),
                      patnerName: chatDetails?.partner?.displayName.toString(),
                    });
                  }}
                  >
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
                    {!unmatched ? "Unmatch Person" : "Match Person"}
                  </Text>
                </TouchableOpacity>

                <View style={whiteBorder} />

                {!isBlocked && (
                  <TouchableOpacity
                    onPress={() => setModalBlockVisible(true)}
                    style={chatActionWrapper}
                  >
                    <IconM
                      style={actionIconView}
                      name={!isBlocked ? "block-helper" : "account-reactivate"}
                      size={20}
                      color={Colors.secondary300}
                    />
                    <Text style={actionText}>
                      {!isBlocked ? "Block Person" : "Unblock Person"}
                    </Text>
                  </TouchableOpacity>
                )}

                <View style={whiteBorder} />
                <TouchableOpacity
                  style={chatActionWrapper}
                  onPress={() => setBlockModalVisible(true)}
                >
                  <IconMI
                    style={actionIconView}
                    name={"report-gmailerrorred"}
                    size={24}
                    color={Colors.secondary300}
                  />
                  <Text style={actionText}>Report User</Text>
                </TouchableOpacity>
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

      <BlockUserModal
        visible={modalBlockVisible}
        hideModal={closeBlockedUser}
        onPressButton={onUpdateBlockChat}
        onPressSkip={closeBlockedUser}
        unmatched={isBlocked}
        patnerName={chatDetails?.partner?.displayName.toString()}
      />

      <WarningModal
        visible={blockModalVisible}
        hideModal={onCloseBlockReson}
        onPressButton={handleReportUser}
        title="Report User"
        descriptionValue="Are you sure you want to report this user? This action cannot be undone."
        buttonTitle="Report"
        buttonSize="small"
        skipTextEnabled={true}
        skipTextValue="Cancel"
        onPressSkip={onCloseBlockReson}
        extra={reasonInputText}
      />
    </View>
  );
};

export default ChatSettingsScreen;
