import { Image, View } from "react-native";

import { FC } from "react";
import { Text } from "react-native-paper";
import styles from "./styles";

interface Props {
  message: string;
  isUser: boolean;
  partnerImage: string;
}

const ChatText: FC<Props> = ({ message, isUser, partnerImage }) => {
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
            source={[
              {
                uri: partnerImage || "",
              },
            ]}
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
