import { Chat, ChatRoom } from "../../../../dataTypes";
import { Image, Text, TouchableOpacity, View } from "react-native";

import { FC } from "react";
import styles from "./styles";

interface Props {
  chatItem: ChatRoom;
  navigateToChatScreen: (chatRoom: ChatRoom) => void;
}

const ChatMainListItem: FC<Props> = ({ chatItem, navigateToChatScreen }) => {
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
                    chatItem.partner.profile_pictures[
                      chatItem.partner.profile_pictures.length - 1
                    ].blobUrl
                  ) || "",
              },
            ]}
          />
        </View>
        <View style={textWrapper}>
          <Text style={nameText}>{chatItem.partner.displayName}</Text>
          <Text style={messageText}>{chatItem.chat.lastMessage}</Text>
        </View>
        <View style={timeAndCountWrapper}>
          <Text style={timeText}>24 min</Text>
          <View style={countTextView}>
            <Text style={countText}>1</Text>
          </View>
        </View>
      </TouchableOpacity>
      <View style={whiteLine}></View>
    </View>
  );
};

export default ChatMainListItem;
