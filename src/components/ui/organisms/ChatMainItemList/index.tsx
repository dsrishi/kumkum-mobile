import {
  Chat,
  ChatRoom,
  LastMessageDataType,
  UnreadCountsType,
} from "../../../../dataTypes";

import ChatMainListItem from "../../molecules/ChatMainListItem";
import { FC } from "react";
import { View } from "react-native";

interface Props {
  navigateToChat: (chatRoom: ChatRoom) => void;
  unreadMessagesCount: UnreadCountsType[];
  lastMessages: LastMessageDataType[];
  chatList: ChatRoom[];
}

const ChatMainItemList: FC<Props> = ({
  chatList,
  unreadMessagesCount,
  lastMessages,
  navigateToChat,
}) => {
  const filterUnreadMessagesCount = (chatId: String) => {
    const unreadCount = unreadMessagesCount.find(
      (unreadCount) => unreadCount.chat_id === chatId
    );
    return unreadCount?.unread_count || 0;
  };
  const filterLastMessage = (chatId: String) => {
    const lastMessage = lastMessages.find(
      (lastMessage) => lastMessage.chatId === chatId
    );
    return lastMessage;
  };
  return (
    <View>
      {chatList.map((chat, key) => (
        <View key={key}>
          <ChatMainListItem
            chatItem={chat}
            unreadCount={filterUnreadMessagesCount(chat.chatId)}
            lastMessage={filterLastMessage(chat.chatId)}
            navigateToChatScreen={navigateToChat}
          />
        </View>
      ))}
    </View>
  );
};

export default ChatMainItemList;
