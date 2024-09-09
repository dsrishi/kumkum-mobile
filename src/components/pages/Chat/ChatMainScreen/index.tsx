import {
  BottomNavigationScreenProps,
  ScreenNames,
} from "../../../../navigationTypes";
import { Chat, MainProfileType } from "../../../../dataTypes";
import { Image, Text, TouchableOpacity, View } from "react-native";
import React, { FC, useEffect, useState } from "react";
import {
  createChatRoom,
  getChatRooms,
} from "../../../../services/ChatServices/ChatService";

import BottomNavigationBar from "../../../ui/molecules/BottomNavigationBar";
import { BottomNavigationScreens } from "../../../../constants";
import ChatMainItemList from "../../../ui/organisms/ChatMainItemList";
import { getProfileData } from "../../../../services/ProfileServices/ProfileService";
import styles from "./styles";
import { useNavigation } from "@react-navigation/native";

const ChatMainScreen: FC = () => {
  const [profileData, setProfileData] = useState<MainProfileType[]>([]);
  const [chatList, setChatList] = useState<Chat[]>([]);
  const navigation =
    useNavigation<
      BottomNavigationScreenProps<ScreenNames.ChatMainScreen>["navigation"]
    >();

  const navigateToChat = () => {
    navigation.navigate(ScreenNames.ChatScreen);
  };

  const fetchSavedChatRooms = async () => {
    await getProfileData().then((res) => {
      if (res.error) {
        console.log("Error", res.error);
      } else {
        setProfileData(res.data || []);
        if (res.data && res.data.length > 0) {
          getChatRooms(res.data[0].id).then((result) => {
            setChatList(result?.data || []);
            console.log("Chat rooms", result);
          });
        }
      }
    });
  };

  // Temporary function for create room for chat (Testing only)
  const createMessageRoom = async () => {
    await getProfileData().then((res) => {
      if (res.error) {
        console.log("Error", res.error);
      } else if (res.data && res.data.length > 0) {
        const reqUser = res.data[0];
        const partnerId = "00050776-6c88-4b25-971d-97252bf68eb5";
        createChatRoom(reqUser, partnerId).then((result) => {
          console.log("Chat room created", result);
        });
      }
    });
  };

  useEffect(() => {
    fetchSavedChatRooms();
  }, []);

  const {
    container,
    gradientView,
    innerGradientView,
    topGradientView,
    headingWrapper,
    heading,
  } = styles();
  return (
    <View style={container}>
      <View style={gradientView}>
        <Image
          style={innerGradientView}
          resizeMode="cover"
          source={require("../../../../assets/splash_gradient.png")}
        />
      </View>
      <View style={topGradientView}>
        <TouchableOpacity onPress={createMessageRoom} style={headingWrapper}>
          <Text style={heading}>Messages</Text>
        </TouchableOpacity>
        <View style={{ flex: 9 }}>
          <ChatMainItemList
            chatList={chatList}
            navigateToChat={navigateToChat}
          />
        </View>
        <View
          style={{
            bottom: 0,
            position: "absolute",
            width: "100%",
            alignSelf: "center",
          }}
        >
          <BottomNavigationBar screenName={BottomNavigationScreens.MESSAGES} />
        </View>
      </View>
    </View>
  );
};

export default ChatMainScreen;
