import { Image, View } from "react-native";

import { FC } from "react";
import { Text } from "react-native-paper";
import styles from "./styles";

interface Props {
  message: string;
  isUser: boolean;
  // partnerImage: string;
  isRead?: boolean;
  type?: string;
  isReadShow?: boolean;
  deleted?: boolean;
}

const ChatText: FC<Props> = ({
  message,
  isUser,
  // partnerImage,
  isRead,
  type = "TEXT",
  isReadShow,
  deleted = false,
}) => {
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
          {/* <Image
            style={image}
            source={
              deleted
                ? require("../../../../assets/blankUser.png")
                : [
                    {
                      uri: partnerImage || "",
                    },
                  ]
            }
          /> */}
          <View style={chatTextWrapper}>
            {type === "IMAGE" ? (
              <Image
                source={{
                  uri:
                    "https://sb-datingapp.upviewtech.com/storage/v1/object/public/everfound/" +
                    message,
                }}
                style={{ width: 200, height: 200, borderRadius: 8 }}
                resizeMode="cover"
              />
            ) : (
              <Text style={chatText}>{message}</Text>
            )}
          </View>
        </View>
      ) : (
        <View style={userChatWrapper}>
          <View style={userChatTextWrapper}>
            {type === "IMAGE" ? (
              <Image
                source={{
                  uri:
                    "https://sb-datingapp.upviewtech.com/storage/v1/object/public/everfound/" +
                    message,
                }}
                style={{ width: 200, height: 200, borderRadius: 8 }}
                resizeMode="cover"
              />
            ) : (
              <Text style={userChatText}>{message}</Text>
            )}
          </View>
          {isReadShow && (
            <Text
              style={{
                color: isRead ? "white" : "trasparent",
                fontSize: 10,
                alignSelf: "flex-end",
                marginTop: 2,
                marginRight: 10,
              }}
            >
              {isRead ? "Read" : ""}
            </Text>
          )}
        </View>
      )}
    </View>
  );
};

export default ChatText;
