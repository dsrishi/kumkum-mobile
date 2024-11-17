import { FC, useEffect, useState } from "react";
import { Image, Text, TouchableOpacity, View } from "react-native";

import AsyncStorage from "@react-native-async-storage/async-storage";
import { ChatRoom } from "../../../../dataTypes";
import { getUnreadMessagesCount } from "../../../../services/ChatServices/ChatService";
import styles from "./styles";
import { supabase } from "../../../../api/Supabase";

interface Props {
  chatItem: ChatRoom;
  navigateToChatScreen: (chatRoom: ChatRoom) => void;
}

const ChatMainListItem: FC<Props> = ({ chatItem, navigateToChatScreen }) => {
  const [unreadMessagesCount, setUnreadMessagesCount] = useState<number>(0);
  const [userStatuses, setUserStatuses] = useState<Record<string, any>>({});

  useEffect(() => {
    const fetchUnreadMessagesCount = async () => {
      try {
        const response = await getUnreadMessagesCount();
        const msgCounts: any[] = response.data;
        msgCounts.forEach((msgCount) => {
          if (msgCount?.chat_id === chatItem?.chatId) {
            setUnreadMessagesCount(msgCount?.unread_count);
          }
        });
      } catch (error) {
        console.error(error);
      }
    };
    fetchUnreadMessagesCount();
  }, []);

  useEffect(() => {
    const subscribeToClientState = async () => {
      if (!chatItem?.chatId || !chatItem?.partner?.id) {
        console.error("Invalid chatItem provided:", chatItem);
        return;
      }

      const roomOne = supabase.channel(String(chatItem?.chatId));
      const userId = await AsyncStorage.getItem("user_token");
      const userStatus = {
        user: userId,
        online_at: new Date().toISOString(),
      };

      try {
        // Subscribe to the channel
        await roomOne.subscribe(async (status) => {
          if (status !== "SUBSCRIBED") return;
          try {
            await roomOne.track(userStatus);
            console.log("User successfully tracked:", userStatus);
          } catch (error) {
            console.error("Error tracking user status:", error);
          }
        });

        // Handle presence events
        roomOne
          .on("presence", { event: "sync" }, () => {
            const newState = roomOne.presenceState();
            console.log("Presence sync state:", newState);

            const updatedStatuses: Record<string, any> = {};
            for (const [userId, sessions] of Object.entries(newState)) {
              sessions.forEach((session) => {
                updatedStatuses[userId] = {
                  online: true,
                  userId,
                  online_at: session.online_at,
                  presence_ref: session.presence_ref,
                };
              });
            }

            setUserStatuses(updatedStatuses);
          })
          .on("presence", { event: "join" }, ({ key, newPresences }) => {
            console.log("User joined:", key, newPresences);

            if (newPresences?.length) {
              setUserStatuses((prevStatuses) => ({
                ...prevStatuses,
                [key]: {
                  online: true,
                  online_at: newPresences[0]?.online_at,
                },
              }));
            }
          })
          .on("presence", { event: "leave" }, ({ key, leftPresences }) => {
            console.log("User left:", key, leftPresences);

            setUserStatuses((prevStatuses) => ({
              ...prevStatuses,
              [key]: {
                ...prevStatuses[key],
                online: false,
                last_seen: prevStatuses[key]?.online_at || null,
              },
            }));
          });
      } catch (error) {
        console.error("Error subscribing to channel:", error);
      }
    };
    subscribeToClientState();
  }, []);

  console.log("userStatuses:", userStatuses);

  const {
    container,
    containerWrapper,
    imageWrapper,
    image,
    textWrapper,
    nameText,
    messageText,
    timeAndCountWrapper,
    timeText,
    countTextView,
    countText,
    whiteLine,
  } = styles();
  return (
    <View style={container}>
      <TouchableOpacity
        style={containerWrapper}
        onPress={() => {
          navigateToChatScreen(chatItem);
        }}
      >
        <View style={imageWrapper}>
          <Image
            style={image}
            source={[
              {
                uri:
                  String(
                    chatItem?.partner?.profile_pictures[
                      chatItem?.partner?.profile_pictures?.length - 1
                    ].blobUrl
                  ) || "",
              },
            ]}
          />
        </View>
        <View style={textWrapper}>
          <Text style={nameText}>{chatItem?.partner?.displayName}</Text>
          <Text style={messageText}>{chatItem?.chat?.lastMessage}</Text>
        </View>
        <View style={timeAndCountWrapper}>
          <Text style={timeText}>24 min</Text>
          {unreadMessagesCount > 0 && (
            <View style={countTextView}>
              <Text style={countText}>{unreadMessagesCount || 0}</Text>
            </View>
          )}
        </View>
      </TouchableOpacity>
      <View style={whiteLine}></View>
    </View>
  );
};

export default ChatMainListItem;
