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
  setAllMessagesAsRead,
  updateLastMessage,
} from "../../../../services/ChatServices/ChatService";
import { useNavigation, useRoute } from "@react-navigation/native";

import BottomChatFieldBar from "../../../ui/molecules/BottomChatFieldBar";
import ChatHeader from "../../../ui/molecules/ChatHeader";
import ChatInitialDisappearingMessage from "../../../ui/molecules/ChatInitialDisappearingMessage";
import ChatText from "../../../ui/molecules/ChatText";
import { RealtimeChannel } from "@supabase/supabase-js";
import styles from "./styles";
import { supabase } from "../../../../api/Supabase";

const ChatScreen: FC = () => {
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
    console.log(presenceTrackStatus);
  };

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
        const newState = channelsMessage.presenceState();
        console.log("sync", newState);
      })
      .on("presence", { event: "join" }, ({ key, newPresences }) => {
        console.log("join", key, newPresences);
      })
      .on("presence", { event: "leave" }, ({ key, leftPresences }) => {
        console.log("leave", key, leftPresences);
      })
      .subscribe(async (status) => {
        if (status !== "SUBSCRIBED") {
          return;
        }

        const userStatus = {
          user: userId,
          online_at: new Date().toISOString(),
        };

        const presenceTrackStatus = await channelsMessage.track(userStatus);
        console.log(presenceTrackStatus);
      });

    console.log("channelsMessage", channelsMessage);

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
    if (messages) {
      setAllMessagesAsRead(userId, String(chatRoomDetails?.chatId));
    }
  }, [messages]);

  const sendChatMessage = async (message: string) => {
    // Send chat message
    await createChatMessage(
      userId,
      String(chatRoomDetails?.chatId),
      message
    ).then((res) => {
      if (res?.success) {
        updateLastMessage(
          String(chatRoomDetails?.chatId),
          userId,
          message
        ).then((res) => {
          console.log("Last message updated", res);
        });
      } else {
        console.error("Failed to create chat message", res?.message);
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
            chatDetails={chatRoomDetails}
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
              matchedPerson={chatRoomDetails?.partner?.displayName as string}
              matchedDate={new Date(messages[0]?.timestamp)}
            />
            <View>
              {/* <View style={dateTimeView}>
                <Text style={dateText}>Today</Text>
                <Text style={timeText}>1:00 PM</Text>
              </View> */}
              {messages.map((message, index) => {
                return (
                  <View key={index}>
                    <ChatText
                      message={message.message}
                      isUser={message.profileId === userId}
                      partnerImage={String(
                        chatRoomDetails.partner.profile_pictures[
                          chatRoomDetails.partner.profile_pictures.length - 1
                        ].blobUrl
                      )}
                    />
                  </View>
                );
              })}
            </View>
          </ScrollView>
          <BottomChatFieldBar
            onSendMessage={sendChatMessage}
            setLastMessage={setLastMessage}
          />
        </KeyboardAvoidingView>
      </View>
    </View>
  );
};

export default ChatScreen;
