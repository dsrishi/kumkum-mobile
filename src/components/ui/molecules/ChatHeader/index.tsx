import { Image, Text, TouchableOpacity, View } from "react-native";

import { ChatRoom } from "../../../../dataTypes";
import { Colors } from "../../../../../globalStyles";
import { FC } from "react";
import IconF from "react-native-vector-icons/Feather";
import IconI from "react-native-vector-icons/Ionicons";
import styles from "./styles";

interface Props {
  goBack: () => void;
  goToSettings: () => void;
  chatDetails: ChatRoom;
}

const ChatHeader: FC<Props> = ({ goBack, goToSettings, chatDetails }) => {
  const {
    image,
    container,
    backIconWrapper,
    iconView,
    imageWrapper,
    nameWrapper,
    nameText,
    moreIconWrapper,
    moreIconInnerWrapper,
    moreIconView,
    redLine,
  } = styles();
  return (
    <View>
      <View style={container}>
        <TouchableOpacity style={backIconWrapper} onPress={goBack}>
          <IconF
            style={iconView}
            name={"chevron-left"}
            size={30}
            color={Colors.primary300}
          />
        </TouchableOpacity>
        <View style={imageWrapper}>
          <Image
            style={image}
            source={[
              {
                uri:
                  String(
                    chatDetails.partner.profile_pictures[
                      chatDetails.partner.profile_pictures.length - 1
                    ].blobUrl
                  ) || "",
              },
            ]}
          />
        </View>
        <View style={nameWrapper}>
          <Text style={nameText}>{chatDetails.partner.displayName}</Text>
        </View>
        <TouchableOpacity style={moreIconWrapper} onPress={goToSettings}>
          <View style={moreIconInnerWrapper}>
            <IconI
              style={moreIconView}
              name={"ellipsis-vertical-circle-outline"}
              size={20}
              color={Colors.primary300}
            />
          </View>
        </TouchableOpacity>
      </View>
      <View style={redLine} />
    </View>
  );
};

export default ChatHeader;
