import {
  BottomNavigationScreenProps,
  ScreenNames,
} from "../../../../navigationTypes";
import { Chat, ChatRoom, MainProfileType } from "../../../../dataTypes";
import { Image, Text, TouchableOpacity, View } from "react-native";
import React, { FC, useEffect, useState } from "react";
import {
  createChatRoom,
  getChatRooms,
} from "../../../../services/ChatServices/ChatService";

import BottomNavigationBar from "../../../ui/molecules/BottomNavigationBar";
import { BottomNavigationScreens } from "../../../../constants";
import ChatMainItemList from "../../../ui/organisms/ChatMainItemList";
import { getProfileData } from "../../../../services/ProfileServices/ProfileService";
import styles from "./styles";
import { supabase } from "../../../../api/Supabase";
import { useNavigation } from "@react-navigation/native";

const ChatMainScreen: FC = () => {
  const [profileData, setProfileData] = useState<MainProfileType[]>([]);
  const [chatList, setChatList] = useState<ChatRoom[]>([]);
  const navigation =
    useNavigation<
      BottomNavigationScreenProps<ScreenNames.ChatMainScreen>["navigation"]
    >();

  const navigateToChat = (chatRoomDetails: ChatRoom) => {
    navigation.navigate(ScreenNames.ChatScreen, {
      chatRoomDetails: chatRoomDetails,
      userId: profileData[0].id,
    });
  };

  const fetchSavedChatRooms = async () => {
    await getProfileData().then((res) => {
      if (res.error) {
        console.log("Error", res.error);
      } else {
        setProfileData(res.data || []);
        if (res.data && res.data.length > 0) {
          getChatRooms(res.data[0].id).then((result) => {
            setChatList(result?.data || []);
          });
        }
      }
    });
  };

  const subscribeToChatRooms = async () => {
    const channel = await supabase
      .channel(profileData[0].id)
      .on(
        "postgres_changes",
        { event: "INSERT", schema: "public", table: "chat_users" },
        async (payload) => {
          console.log("Chat room created!", payload);
          if (payload.new && payload.new.profileId === profileData[0].id) {
            const chatId = payload.new.chatId;
            const { error: chatError, data: chatData } = await supabase
              .from("chats")
              .select()
              .eq("id", chatId)
              .single();

            if (chatData) {
              console.log("Chat room data:", chatData);
              setChatList((prevChatList) => [...prevChatList, chatData]);
            } else {
              console.error("No chat room data found");
            }
          } else {
            console.log(
              "Change received, but profileId does not match the channel id."
            );
          }
        }
      )
      .subscribe();

    console.log("Subscription object", channel);

    return channel;
  };

  // Temporary function for create room for chat (Testing only)
  // const createMessageRoom = async () => {
  //   await getProfileData().then((res) => {
  //     if (res.error) {
  //       console.log("Error", res.error);
  //     } else if (res.data && res.data.length > 0) {
  //       const reqUser = res.data[0];
  //       const partnerId = "ffa62f8e-212b-4038-87ae-292156e2a819";
  //       createChatRoom(reqUser, partnerId).then((result) => {
  //         console.log("Chat room created", result);
  //       });
  //     }
  //   });
  // };

  useEffect(() => {
    fetchSavedChatRooms();
    subscribeToChatRooms();
  }, []);

  console.log("Chat list new", chatList);

  const {
    container,
    gradientView,
    innerGradientView,
    topGradientView,
    headingWrapper,
    heading,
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
        <TouchableOpacity onPress={() => {}} style={headingWrapper}>
          <Text style={heading}>Messages</Text>
        </TouchableOpacity>
        <View style={{ flex: 9 }}>
          <ChatMainItemList
            chatList={chatList}
            navigateToChat={navigateToChat}
          />
        </View>
        <View
          style={{
            bottom: 0,
            position: "absolute",
            width: "100%",
            alignSelf: "center",
          }}
        >
          <BottomNavigationBar screenName={BottomNavigationScreens.MESSAGES} />
        </View>
      </View>
    </View>
  );
};

export default ChatMainScreen;
