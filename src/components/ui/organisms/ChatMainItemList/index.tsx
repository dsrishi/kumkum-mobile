import ChatMainListItem from "../../molecules/ChatMainListItem";
import { FC } from "react";
import { View } from "react-native";

interface Props {
  navigateToChat: () => void;
}

const ChatMainItemList: FC<Props> = ({ navigateToChat }) => {
  return (
    <View>
      <ChatMainListItem navigateToChatScreen={navigateToChat} />
      <ChatMainListItem navigateToChatScreen={navigateToChat} />
      <ChatMainListItem navigateToChatScreen={navigateToChat} />
    </View>
  );
};

export default ChatMainItemList;
