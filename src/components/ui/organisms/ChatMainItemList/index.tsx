import { Chat, ChatRoom } from "../../../../dataTypes";

import ChatMainListItem from "../../molecules/ChatMainListItem";
import { FC } from "react";
import { View } from "react-native";

interface Props {
  navigateToChat: (chatRoom: ChatRoom) => void;
  chatList: ChatRoom[];
}

const ChatMainItemList: FC<Props> = ({ chatList, navigateToChat }) => {
  console.log("Chat list", chatList);
  return (
    <View>
      {chatList.map((chat, key) => (
        <View key={key}>
          <ChatMainListItem
            chatItem={chat}
            navigateToChatScreen={navigateToChat}
          />
        </View>
      ))}
    </View>
  );
};

export default ChatMainItemList;
