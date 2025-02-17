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
  isOnline: boolean;
  lastSeen: string;
  isShowActiveStatus?: boolean;
  hideSettings?: boolean;
}

const ChatHeader: FC<Props> = ({
  goBack,
  goToSettings,
  chatDetails,
  isOnline,
  lastSeen,
  isShowActiveStatus,
  hideSettings,
}) => {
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
            source={chatDetails?.partner?.deleted ? require("../../../../assets/blankUser.png") : [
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
          <Text style={[nameText, { marginBottom: 5 }]}>
            {chatDetails?.partner?.deleted ? "User Deleted" : chatDetails.partner.displayName}
          </Text>
          {isShowActiveStatus && (
            <Text
              style={{
                color: isOnline ? "green" : "gray",
                fontSize: 12,
              }}
            >
              <View
                style={{
                  width: 10,
                  height: 10,
                  borderRadius: 5,
                  backgroundColor: isOnline ? "#00FF19" : "#AEAEAE",
                  marginRight: 5,
                }}
              ></View>{" "}
              {isOnline ? "Online" : lastSeen ? lastSeen : "Offline"}
            </Text>
          )}
        </View>
       {!hideSettings && <TouchableOpacity style={moreIconWrapper} onPress={goToSettings}>
          <View style={moreIconInnerWrapper}>
            <IconI
              style={moreIconView}
              name={"ellipsis-vertical-circle-outline"}
              size={20}
              color={Colors.primary300}
            />
          </View>
        </TouchableOpacity>}
      </View>
      <View style={redLine} />
    </View>
  );
};

export default ChatHeader;
