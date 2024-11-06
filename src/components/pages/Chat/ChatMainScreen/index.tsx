import {
  BottomNavigationScreenProps,
  ScreenNames,
} from "../../../../navigationTypes";
import { Chat, ChatRoom, MainProfileType } from "../../../../dataTypes";
import { Image, ScrollView, Text, TouchableOpacity, View } from "react-native";
import React, { FC, useEffect, useState } from "react";
import {
  createChatRoom,
  getChatRooms,
} from "../../../../services/ChatServices/ChatService";

import BottomNavigationBar from "../../../ui/molecules/BottomNavigationBar";
import { BottomNavigationScreens } from "../../../../constants";
import ChatMainItemList from "../../../ui/organisms/ChatMainItemList";
import { getProfileData } from "../../../../services/ProfileServices/ProfileService";
//import moment from "moment";
import styles from "./styles";
import { supabase } from "../../../../api/Supabase";
import { useNavigation } from "@react-navigation/native";

const ChatMainScreen: FC = () => {
  const [profileData, setProfileData] = useState<MainProfileType[]>([]);
  const [chatList, setChatList] = useState<ChatRoom[]>([]);
  //const [userStatuses, setUserStatuses] = useState<Record<string, any>>({});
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
    const channel = supabase
      .channel(profileData[0]?.id)
      .on(
        "postgres_changes",
        { event: "INSERT", schema: "public", table: "chat_users" },
        async (payload) => {
          if (payload.new && payload.new.profileId === profileData[0].id) {
            const chatId = payload.new.chatId;
            const { error: chatError, data: chatData } = await supabase
              .from("chats")
              .select()
              .eq("id", chatId)
              .single();

            if (chatData) {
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

    return channel;
  };

  // const subscribeToClientState = async () => {
  //   const roomOne = supabase.channel("77b17042-9570-4f2b-a7ba-b28710b5862a");
  //   const userStatus = {
  //     user: profileData[0]?.id,
  //     online_at: new Date().toISOString(),
  //   };

  //   roomOne.subscribe(async (status) => {
  //     if (status !== "SUBSCRIBED") return;
  //     await roomOne.track(userStatus);
  //   });

  //   roomOne
  //     .on("presence", { event: "sync" }, () => {
  //       const newState = roomOne.presenceState();
  //       console.log("sync", newState);
  //       const updatedStatuses: Record<string, any> = {};

  //       for (const [userId, sessions] of Object.entries(newState)) {
  //         sessions.forEach((session) => {
  //           updatedStatuses[userId] = {
  //             online: true,
  //             userId: userId,
  //             online_at: session.online_at,
  //             presence_ref: session.presence_ref,
  //           };
  //         });
  //       }

  //       setUserStatuses(updatedStatuses); // Update the user statuses state
  //     })
  //     .on("presence", { event: "join" }, ({ key, newPresences }) => {
  //       console.log("join", key, newPresences);
  //       setUserStatuses((prevStatuses) => ({
  //         ...prevStatuses,
  //         [key]: {
  //           online: true,
  //           online_at: newPresences[0].online_at,
  //         },
  //       }));
  //     })
  //     .on("presence", { event: "leave" }, ({ key, leftPresences }) => {
  //       console.log("leave", key, leftPresences);
  //       setUserStatuses((prevStatuses) => ({
  //         ...prevStatuses,
  //         [key]: {
  //           ...prevStatuses[key],
  //           online: false,
  //           last_seen: prevStatuses[key]?.online_at,
  //         },
  //       }));
  //     })
  //     .subscribe();
  // };

  useEffect(() => {
    fetchSavedChatRooms();
  }, []);

  useEffect(() => {
    if (profileData.length > 0) {
      subscribeToChatRooms();
      //subscribeToClientState();
    }
  }, [profileData]);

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
        <View style={headingWrapper}>
          <Text style={heading}>Messages</Text>
        </View>
        <View style={{ flex: 9, marginTop: 80 }}>
          <ScrollView
            showsVerticalScrollIndicator={false}
            style={{ bottom: 80 }}
          >
            <ChatMainItemList
              chatList={chatList}
              navigateToChat={navigateToChat}
            />
          </ScrollView>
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
