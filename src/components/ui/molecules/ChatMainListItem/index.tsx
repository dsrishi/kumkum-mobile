import { Image, Text, TouchableOpacity, View } from "react-native";

import { FC } from "react";
import styles from "./styles";

interface Props {
  navigateToChatScreen: () => void;
}

const ChatMainListItem: FC<Props> = ({ navigateToChatScreen }) => {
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
      <TouchableOpacity style={containerWrapper} onPress={navigateToChatScreen}>
        <View style={imageWrapper}>
          <Image
            style={image}
            source={require("../../../../assets/profile_card_preview.png")}
          />
        </View>
        <View style={textWrapper}>
          <Text style={nameText}>Samir Prathapan</Text>
          <Text style={messageText}>Okay See You !</Text>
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
