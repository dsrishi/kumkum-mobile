import { Image, View } from "react-native";

import { FC } from "react";
import { Text } from "react-native-paper";
import styles from "./styles";

interface Props {
  message: string;
  isUser: boolean;
}

const ChatText: FC<Props> = ({ message, isUser }) => {
  const {
    container,
    chatWrapper,
    image,
    chatText,
    chatTextWrapper,
    userChatWrapper,
    userChatTextWrapper,
    userChatText,
  } = styles();
  return (
    <View style={container}>
      {!isUser ? (
        <View style={chatWrapper}>
          <Image
            style={image}
            source={require("../../../../assets/profile_card_preview.png")}
          />
          <View style={chatTextWrapper}>
            <Text style={chatText}>{message}</Text>
          </View>
        </View>
      ) : (
        <View style={userChatWrapper}>
          <View style={userChatTextWrapper}>
            <Text style={userChatText}>{message}</Text>
          </View>
        </View>
      )}
    </View>
  );
};

export default ChatText;
