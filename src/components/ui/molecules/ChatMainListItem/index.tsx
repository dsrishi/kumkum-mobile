import { ChatRoom, LastMessageDataType } from "../../../../dataTypes";
import { FC, useEffect, useState } from "react";
import { Image, Text, TouchableOpacity, View } from "react-native";

import { getChatLastMessageTimeByChatId } from "../../../../services/ChatServices/ChatService";
import moment from "moment";
import styles from "./styles";

interface Props {
  chatItem: ChatRoom;
  unreadCount: number;
  lastMessage: LastMessageDataType | undefined;
  navigateToChatScreen: (chatRoom: ChatRoom) => void;
}

const ChatMainListItem: FC<Props> = ({
  chatItem,
  unreadCount,
  lastMessage,
  navigateToChatScreen,
}) => {
  const [defaultLastMessageTime, setDefaultLastMessageTime] =
    useState<string>();
  const fetchLastMessageSentTime = async () => {
    await getChatLastMessageTimeByChatId(String(chatItem?.chatId)).then(
      (res) => {
        if (res.success && res.data) {
          setDefaultLastMessageTime(res.data[0].lastMessageSentTime);
        }
      }
    );
  };

  useEffect(() => {
    fetchLastMessageSentTime();
  }, []);

  const convertDateToMinutes = (date: string) => {
    const messageDate = moment.utc(date).local();
    const currentDate = moment();
    const duration = moment.duration(currentDate.diff(messageDate));
    const minutes = Math.floor(duration.asMinutes());

    if (minutes < 1) {
      return "just now";
    } else if (minutes < 60) {
      return `${minutes}min`;
    } else if (duration.asHours() < 24) {
      return `${Math.floor(duration.asHours())}hrs`;
    } else if (duration.asDays() < 7) {
      return `${Math.floor(duration.asDays())}d`;
    } else {
      return messageDate.format("MMM D");
    }
  };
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

  const deleted = chatItem?.partner?.deleted ? true : false;
  const isBlocked = chatItem?.chat?.isBlocked ? true : false;
  const isShowTime = deleted ? false : isBlocked ? false : true;

  return (
    <View style={container}>
      <TouchableOpacity
        style={containerWrapper}
        onPress={() => {
          navigateToChatScreen(chatItem);
        }}
        disabled={chatItem?.chat?.isBlocked ? true : false}
      >
        <View style={imageWrapper}>
          <Image
            style={image}
            source={
              chatItem?.partner?.deleted || chatItem?.chat?.isBlocked
                ? require("../../../../assets/blankUser.png")
                : [
                    {
                      uri:
                        String(
                          chatItem?.partner?.profile_pictures[
                            chatItem?.partner?.profile_pictures?.length - 1
                          ].blobUrl
                        ) || "",
                    },
                  ]
            }
          />
        </View>
        <View style={textWrapper}>
          <Text style={nameText}>
            {chatItem?.partner?.deleted
              ? "User Deleted"
              : chatItem?.partner?.displayName}
          </Text>
          <Text style={messageText}>
            {chatItem?.chat?.isBlocked
              ? "Chat is not available"
              : lastMessage?.lastMessage || chatItem?.chat?.lastMessage}
          </Text>
        </View>
        {isShowTime && (
          <View style={timeAndCountWrapper}>
            {(lastMessage?.lastMessageTime || defaultLastMessageTime) && (
              <Text style={timeText}>
                {convertDateToMinutes(
                  lastMessage?.lastMessageTime || defaultLastMessageTime || ""
                )}
              </Text>
            )}
            {
              unreadCount > 0 && (
                <View style={countTextView}>
                  <Text style={countText}>{unreadCount || 0}</Text>
                </View>
              )}
          </View>
        )}
      </TouchableOpacity>
      <View style={whiteLine}></View>
    </View>
  );
};

export default ChatMainListItem;
