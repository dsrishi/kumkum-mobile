import {
  BottomNavigationScreenProps,
  ScreenNames,
} from "../../../../navigationTypes";
import { ChatMessage, ChatRoom } from "../../../../dataTypes";
import {
  Image,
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
  getChatMessages,
} from "../../../../services/ChatServices/ChatService";
import { useNavigation, useRoute } from "@react-navigation/native";

import BottomChatFieldBar from "../../../ui/molecules/BottomChatFieldBar";
import ChatHeader from "../../../ui/molecules/ChatHeader";
import ChatInitialDisappearingMessage from "../../../ui/molecules/ChatInitialDisappearingMessage";
import ChatText from "../../../ui/molecules/ChatText";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import styles from "./styles";
import { supabase } from "../../../../api/Supabase";

const ChatScreen: FC = () => {
  const scrollViewRef = useRef<ScrollView>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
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
    }
    console.log("All chat messages", res);
  };

  const subscribeToChatMessages = async () => {
    const channelsMessage = await supabase
      .channel(String(chatRoomDetails?.chatId))
      .on(
        "postgres_changes",
        { event: "INSERT", schema: "public", table: "chat_messages" },
        (payload) => {
          console.log("Message received!", payload);

          // if (payload.new && payload.new.profileId === userId) {
          //   console.log("My Own Message", payload.new);
          // } else {
          //   console.log("Other User Message", payload.new);
          // }

          setMessages((prevMessages) => [
            ...prevMessages,
            payload.new as ChatMessage,
          ]);
        }
      )
      .subscribe();

    console.log("Subscription object", channelsMessage);

    return channelsMessage;
  };

  useEffect(() => {
    if (scrollViewRef.current) {
      scrollViewRef.current.scrollToEnd({ animated: true });
    }
  }, [messages]);

  useEffect(() => {
    fetchAllChatMessages();
    subscribeToChatMessages();
  }, []);

  const sendChatMessage = async (message: string) => {
    // Send chat message
    await createChatMessage(
      userId,
      String(chatRoomDetails?.chatId),
      message
    ).then((res) => {
      if (res?.success) {
        console.log("Chat message created", res.data);
      } else {
        console.error("Failed to create chat message", res?.message);
      }
    });
  };

  const goBackToChat = () => {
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
        <KeyboardAwareScrollView
          ref={scrollViewRef}
          contentContainerStyle={{ flexGrow: 1 }}
          style={{ height: "100%" }}
        >
          {/* Disappearing Message for the First Time */}
          <ChatInitialDisappearingMessage isFirstTime={false} />
          <View style={{ flex: 1 }}>
            <View style={dateTimeView}>
              <Text style={dateText}>Today</Text>
              <Text style={timeText}>1:00 PM</Text>
            </View>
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
        </KeyboardAwareScrollView>
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "position" : "height"}
          keyboardVerticalOffset={Platform.OS === "ios" ? 80 : 0} // Adjust offset if needed
          style={{
            justifyContent: "flex-end",
          }}
        >
          <View
            style={{
              width: "100%",
              alignSelf: "center",
            }}
          >
            <BottomChatFieldBar
              onSendMessage={sendChatMessage}
              setLastMessage={setLastMessage}
            />
          </View>
        </KeyboardAvoidingView>
      </View>
    </View>
  );
};

export default ChatScreen;
