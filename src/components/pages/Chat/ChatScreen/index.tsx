import {
  BottomNavigationScreenProps,
  ScreenNames,
} from "../../../../navigationTypes";
import { ChatMessage, ChatRoom } from "../../../../dataTypes";
import {
  Image,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  View,
} from "react-native";
import React, { FC, useEffect, useRef, useState } from "react";
import {
  createChatMessage,
  getAllChatMessages,
  getChatUnmatchedByChatId,
  setAllMessagesAsRead,
  setUnreadMessagesAsRead,
  updateLastMessage,
} from "../../../../services/ChatServices/ChatService";
import {
  useFocusEffect,
  useNavigation,
  useRoute,
} from "@react-navigation/native";

import BottomChatFieldBar from "../../../ui/molecules/BottomChatFieldBar";
import ChatHeader from "../../../ui/molecules/ChatHeader";
import ChatInitialDisappearingMessage from "../../../ui/molecules/ChatInitialDisappearingMessage";
import ChatText from "../../../ui/molecules/ChatText";
import { RealtimeChannel } from "@supabase/supabase-js";
import styles from "./styles";
import { supabase } from "../../../../api/Supabase";
import { groupMessagesByDate } from "../../../../utils/dateUtils";
import DateSeparator from "../../../ui/molecules/DateSeparator";
import {
  getChatUserSettings,
  getImageUrl,
  getProfileSettings,
  uploadAndGetImageUrls,
  validateImage,
} from "../../../../services/ProfileServices/ProfileService";
import {
  Colors,
  FontFamily,
  FontSize,
  LineHeight,
} from "../../../../../globalStyles";
import { convertDateToLastSeen } from "../../../../utils/lastSeenText";
import { encryptMessage } from "../../../../utils/encryptDecrypt";
import { validateInputs } from "../../../../utils/wordcheck";
import { useToast } from "react-native-toast-notifications";

const ChatScreen: FC = () => {
  const toast = useToast();
  const scrollViewRef = useRef<ScrollView>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isFirstTime, setIsFirstTime] = useState<boolean>(false);
  const [lastMessage, setLastMessage] = useState<string>("");

  const navigation =
    useNavigation<
      BottomNavigationScreenProps<ScreenNames.ChatScreen>["navigation"]
    >();

  const route =
    useRoute<BottomNavigationScreenProps<ScreenNames.ChatScreen>["route"]>();

  const { chatRoomDetails, userId } = route.params as {
    chatRoomDetails: ChatRoom;
    userId: string;
  };

  const [chatActiveStatus, setChatActiveStatus] = useState<boolean>(true);
  const [chatEnableRead, setChatEnableRead] = useState<boolean>(true);
  const [chatEnableNotification, setChatEnableNotification] =
    useState<boolean>(true);
  const [chatUnmatched, setChatUnmatched] = useState<boolean>(false);
  const [chatIsBlocked, setChatIsBlocked] = useState<boolean>(false);
  // const [isPartnerInChat, setIsPartnerInChat] = useState<boolean>(false);

  const fetchProfileSetting = async () => {
    const { data: unmatchData, success } = await getChatUnmatchedByChatId(
      chatRoomDetails?.chatId?.toString()
    );
    if (success) {
      if (unmatchData && unmatchData[0]?.unMatched) {
        setChatUnmatched(unmatchData[0]?.unMatched);
        setChatIsBlocked(unmatchData[0]?.isBlocked);
        const { data, error } = await getChatUserSettings(
          chatRoomDetails?.chatId?.toString()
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
      }
    }
  };

  useFocusEffect(
    React.useCallback(() => {
      fetchProfileSetting();
    }, [])
  );

  useEffect(() => {
    setUnreadMessagesAsRead(
      chatRoomDetails?.partner?.id?.toString(),
      String(chatRoomDetails?.chatId)
    );
  }, []);

  const fetchAllChatMessages = async () => {
    const res = await getAllChatMessages(String(chatRoomDetails.chatId));

    if (res?.success) {
      setMessages(res?.data ?? []);
      if (res?.data && res?.data.length < 1) {
        setIsFirstTime(true);
      }
    }
  };

  const untrackPresence = async (channel: RealtimeChannel) => {
    const presenceTrackStatus = await channel.untrack();
    console.log("SUBSCRIBED", presenceTrackStatus);
  };

  const [isPartnerOnline, setIsPartnerOnline] = useState(false);

  const subscribeToChatMessages = async () => {
    const channelsMessage = await supabase
      .channel(String(chatRoomDetails?.chatId), {
        config: {
          presence: {
            key: userId, // Replace with the unique identifier for your users
          },
        },
      })
      .on(
        "postgres_changes",
        { event: "INSERT", schema: "public", table: "chat_messages" },
        (payload) => {
          setMessages((prevMessages) => [
            ...prevMessages,
            payload.new as ChatMessage,
          ]);
        }
      )
      .on("presence", { event: "sync" }, () => {
        const presenceState = channelsMessage.presenceState();
        // Check if partner is in the presence state
        // const isOnline = Object.keys(presenceState).some((key) =>
        //   presenceState[key].some(
        //     (presence: any) => presence.user === chatRoomDetails.partner.id
        //   )
        // );

        const presenceKey = Object.keys(presenceState);
        const isPartner =
          presenceKey[0] === chatRoomDetails?.partner?.id?.toString();
        const isChat =
          (presenceState[presenceKey[1]] as any[])?.[0]?.chatId ===
          chatRoomDetails?.chatId?.toString();

        // console.log(
        //   "LOGTEST:isPartner",
        //   isPartner,
        //   presenceKey[0],
        //   chatRoomDetails.partner.id
        // );
        // console.log(
        //   "LOGTEST:isChat",
        //   isChat,
        //   (presenceState[presenceKey[1]] as any[])?.[0]?.chatId,
        //   chatRoomDetails?.chatId
        // );
        const isOnline = isPartner && isChat ? true : false;

        setIsPartnerOnline(isOnline);

        // Check if partner is specifically in this chat
        // const isInChat = Object.keys(presenceState).some((key) =>
        //   presenceState[key].some(
        //     (presence: any) =>
        //       presence.user === chatRoomDetails.partner.id &&
        //       presence.chatId === chatRoomDetails?.chatId
        //   )
        // );

        // const presenceKey = Object.keys(presenceState)
        // const pat = presenceKey[0] === chatRoomDetails.partner.id;
        // const ct = (presenceState[presenceKey[1]] as any[])?.[0]?.chatId === chatRoomDetails?.chatId
        // console.log('LOGTEST:pat', pat, presenceKey[0], chatRoomDetails.partner.id);
        // console.log('LOGTEST:ct', ct, (presenceState[presenceKey[1]] as any[])?.[0]?.chatId, chatRoomDetails?.chatId);
        // const isInChat = pat && ct;
        // console.log('LOGTEST:isInChat', isInChat);
        // setIsPartnerInChat(isInChat);
      })
      .on("presence", { event: "join" }, ({ key, newPresences }) => {
        // console.log('LOGTEST:join', newPresences[0]);
        // const joiningUser =
        //   newPresences[0]?.user === chatRoomDetails.profileId;
        // const isChat =
        //   newPresences[0]?.chatId === chatRoomDetails?.chatId?.toString();
        // // if (joiningUser && isChat) {
        // //   setIsPartnerOnline(true);
        // // }
        // const isOnline = joiningUser && isChat ? true : false;
        // console.log(
        //   "LOGTEST:isPartner2",
        //   joiningUser,
        //   newPresences[0]?.user,
        //   chatRoomDetails.partner.id
        // );
        // console.log(
        //   "LOGTEST:isChat2",
        //   isChat,
        //   newPresences[0]?.chatId,
        //   chatRoomDetails?.chatId
        // );
        // setIsPartnerOnline(isOnline);
      })
      .on("presence", { event: "leave" }, ({ key, leftPresences }) => {
        const leavingUser = leftPresences[0]?.user;
        if (leavingUser === chatRoomDetails.partner.id) {
          setIsPartnerOnline(false);
        }
      })
      .subscribe(async (status) => {
        if (status !== "SUBSCRIBED") {
          return;
        }

        const userStatus = {
          user: userId,
          chatId: chatRoomDetails?.chatId?.toString(),
          online_at: new Date().toISOString(),
        };

        const presenceTrackStatus = await channelsMessage.track(userStatus);
        console.log("SUBSCRIBED", presenceTrackStatus);
      });

    return channelsMessage;
  };

  const scrollToBottom = () => {
    scrollViewRef.current?.scrollToEnd({ animated: true });
  };

  useEffect(() => {
    if (scrollViewRef.current) {
      scrollViewRef.current.scrollToEnd({ animated: true });
    }
  }, [messages]);

  useEffect(() => {
    fetchAllChatMessages().then(() => {
      scrollToBottom(); // Scroll to bottom when chat is opened
    });
    subscribeToChatMessages();

    // Scroll to bottom when the keyboard opens
    const keyboardDidShowListener = Keyboard.addListener(
      "keyboardDidShow",
      scrollToBottom
    );

    // Cleanup keyboard listener on unmount
    return () => {
      keyboardDidShowListener.remove();
    };
  }, []);

  useEffect(() => {
    if (isPartnerOnline) {
      setMessages((prev) =>
        prev?.map((message) => {
          if (!message?.isRead) {
            message.isRead = true;
          }
          return message;
        })
      );
    }
  }, [isPartnerOnline]);

  const sendChatMessage = async (message: string, type: "TEXT" | "IMAGE") => {
    // Send chat messages
    const validate = validateInputs([message], toast);
    if (!validate) {
      return;
    }

    await createChatMessage(
      userId,
      String(chatRoomDetails?.chatId),
      message,
      type,
      isPartnerOnline
    ).then((res) => {
      if (res?.success) {
        updateLastMessage(
          String(chatRoomDetails?.chatId),
          userId,
          type === "TEXT" ? message : "Image"
        ).then((res) => {
          console.log("Last message updated", res);
        });
      } else {
        console.error("Failed to create chat message", res?.message);
      }
    });
  };

  const onSendImage = async (imageUri: string) => {
    await uploadAndGetImageUrls(imageUri).then(async (res) => {
      if (res?.error) {
        console.log("Error", res?.error);
        // toast.show(res?.error?.message || 'Upload failed', {
        //   type: "danger",
        // });
      } else {
        if (res?.data) {
          const isValid = await validateImage(res?.data?.fullPath, res?.data?.path);
          if (isValid?.data) {
            const _data = await getImageUrl(res?.data?.path);
            if (_data?.publicUrl) {
              await sendChatMessage(_data?.publicUrl, "IMAGE");
            } else {
              toast.show("Uploading error, try again", {
                type: "danger",
              });
            }
          } else {
            toast.show(isValid?.error!, {
              type: "danger",
            });
          }
        }
      }
    });
  };

  const goBackToChat = async () => {
    const channelsMessage = await subscribeToChatMessages();
    await untrackPresence(channelsMessage);
    navigation.navigate(ScreenNames.ChatMainScreen);
  };

  const navigateToChatSettings = () => {
    navigation.navigate(ScreenNames.ChatSettingsScreen, {
      chatDetails: chatRoomDetails,
      unmatched: chatUnmatched,
      isBlocked: chatIsBlocked,
    });
  };

  const {
    container,
    gradientView,
    innerGradientView,
    topGradientView,
    dateTimeView,
    dateText,
    timeText,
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
        <View style={{ top: 0 }}>
          <ChatHeader
            goBack={goBackToChat}
            goToSettings={navigateToChatSettings}
            hideSettings={chatRoomDetails?.partner?.deleted || false}
            chatDetails={chatRoomDetails}
            isOnline={chatRoomDetails?.partner?.onlineStatus} //isPartnerOnline
            lastSeen={convertDateToLastSeen(chatRoomDetails?.partner?.lastSeen)}
            isShowActiveStatus={
              chatRoomDetails?.partner?.deleted
                ? chatRoomDetails?.partner?.deleted
                : chatActiveStatus
            }
          />
        </View>
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          style={{ flex: 1 }}
          keyboardVerticalOffset={Platform.OS === "ios" ? 80 : 100}
        >
          <ScrollView
            ref={scrollViewRef}
            contentContainerStyle={{ paddingBottom: 20 }}
            onContentSizeChange={scrollToBottom}
            showsVerticalScrollIndicator={false}
          >
            {/* Disappearing Message for the First Time */}
            <ChatInitialDisappearingMessage
              isFirstTime={isFirstTime}
              matchedPerson={
                chatRoomDetails?.partner?.deleted
                  ? "deleted user"
                  : (chatRoomDetails?.partner?.displayName as string)
              }
              matchedDate={new Date(messages[0]?.timestamp)}
            />
            <View>
              {Object?.entries(groupMessagesByDate(messages)).map(
                ([date, dateMessages]) => (
                  <View key={date}>
                    <DateSeparator date={date} />
                    {dateMessages?.map((message, index) => (
                      <View key={index}>
                        <ChatText
                          message={message?.message}
                          isUser={message?.profileId === userId}
                          isRead={message?.isRead}
                          isReadShow={chatEnableRead}
                          type={message?.type}
                          deleted={chatRoomDetails?.partner?.deleted}
                          // partnerImage={String(
                          //   chatRoomDetails?.partner?.profile_pictures[
                          //     chatRoomDetails?.partner?.profile_pictures
                          //       .length - 1
                          //   ]?.blobUrl
                          // )}
                        />
                      </View>
                    ))}
                  </View>
                )
              )}
            </View>
          </ScrollView>
          {chatUnmatched || chatRoomDetails?.partner?.deleted ? (
            <View style={dateTimeView}>
              <Text
                style={{
                  fontFamily: FontFamily.interRegular,
                  fontSize: FontSize.sizeMedium,
                  color: Colors.primary300,
                  fontWeight: "400",
                  lineHeight: LineHeight.lineHeightMediumLarge,
                  textAlign: "center",
                }}
              >
                {chatRoomDetails?.partner?.deleted
                  ? "User has been deleted"
                  : "User has been unmatched"}
              </Text>
            </View>
          ) : (
            <BottomChatFieldBar
              onSendMessage={sendChatMessage}
              setLastMessage={setLastMessage}
              onSendImage={onSendImage}
            />
          )}
        </KeyboardAvoidingView>
      </View>
    </View>
  );
};

export default ChatScreen;
