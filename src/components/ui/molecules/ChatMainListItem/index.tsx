import { FC, useEffect, useState } from "react";
import { Image, Text, TouchableOpacity, View } from "react-native";

import { ChatRoom } from "../../../../dataTypes";
import { getUnreadMessagesCount } from "../../../../services/ChatServices/ChatService";
import styles from "./styles";

interface Props {
  chatItem: ChatRoom;
  navigateToChatScreen: (chatRoom: ChatRoom) => void;
}

const ChatMainListItem: FC<Props> = ({ chatItem, navigateToChatScreen }) => {
  const [unreadMessagesCount, setUnreadMessagesCount] = useState<number>(0);

  useEffect(() => {
    const fetchUnreadMessagesCount = async () => {
      try {
        const response = await getUnreadMessagesCount();
        console.log("response:", response);
        const msgCounts: any[] = response.data;
        msgCounts.forEach((msgCount) => {
          console.log("msgCount:", msgCount);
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

  console.log("unreadMessagesCount:", unreadMessagesCount);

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
