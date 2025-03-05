import {
  BottomNavigationScreenProps,
  ScreenNames,
} from "../../../../navigationTypes";
import {
  ChatRoom,
  LastMessageDataType,
  MainProfileType,
  UnreadCountsType,
} from "../../../../dataTypes";
import {
  Image,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
  ActivityIndicator,
  ImageBackground,
  Dimensions,
  Platform,
} from "react-native";
import React, { FC, useCallback, useEffect, useState } from "react";
import { useFocusEffect, useNavigation } from "@react-navigation/native";

import BottomNavigationBar from "../../../ui/molecules/BottomNavigationBar";
import { BottomNavigationScreens } from "../../../../constants";
import ChatMainItemList from "../../../ui/organisms/ChatMainItemList";
import { getChatRooms } from "../../../../services/ChatServices/ChatService";
import { getProfileData } from "../../../../services/ProfileServices/ProfileService";
import styles from "./styles";
import { supabase } from "../../../../api/Supabase";
import DButton from "../../../ui/atoms/DButton";
import {
  Colors,
  FontFamily,
  FontSize,
  LineHeight,
} from "../../../../../globalStyles";
import { useGlobalContext } from "../../../../context/globalStore";

const ChatMainScreen: FC = () => {
  const {profileData} = useGlobalContext()
  // const [profileData, setProfileData] = useState<MainProfileType[]>([]);
  const [chatList, setChatList] = useState<ChatRoom[]>([]);
  const [chatIdList, setChatIdList] = useState<String[]>([]);
  const [unreadMessagesCount, setUnreadMessagesCount] =
    useState<UnreadCountsType[]>();
  const [lastMessages, setLastMessages] = useState<LastMessageDataType[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const navigation =
    useNavigation<
      BottomNavigationScreenProps<ScreenNames.ChatMainScreen>["navigation"]
    >();

  const navigateToChat = (chatRoomDetails: ChatRoom) => {
    navigation.navigate(ScreenNames.ChatScreen, {
      chatRoomDetails: chatRoomDetails,
      userId: profileData[0].id,
    });
  };

  // Keep the commented version
  // const fetchSavedChatRooms = async () => {
  //   await getProfileData().then((res) => {
  //     if (res.error) {
  //       console.log("Error", res.error);
  //     } else {
  //       setProfileData(res.data || []);
  //       if (res.data && res.data.length > 0) {
  //         getChatRooms(res.data[0].id).then((result) => {
  //           const formattedChats =
  //             result?.data?.map((chat) => ({
  //               ...chat,
  //               chat: {
  //                 id: chat.chat[0]?.id,
  //                 lastMessage: chat.chat[0]?.lastMessage,
  //               },
  //               partner: chat.partner[0],
  //             })) || [];
  //           return setChatList(formattedChats);
  //         });
  //       }
  //     }
  //   });
  // };

  const fetchSavedChatRooms = async () => {
    setIsLoading(true);
    try {
      // const res = await getProfileData();
      // if (res.error) {
      //   console.log("Error", res.error);
      // } else {
      //   setProfileData(res.data || []);
        
      // }
      if (profileData && profileData?.length > 0 && profileData[0]?.id) {
        const result = await getChatRooms(profileData[0]?.id);
        setChatList(result?.data || []);

        // Subscribe to real-time changes on chat_users table
        const channel = supabase
          .channel("chat_users_changes")
          .on(
            "postgres_changes",
            {
              event: "*", // Listen to all events (INSERT, UPDATE, DELETE)
              schema: "public",
              table: "chat_users",
              filter: `profileId=eq.${profileData[0]?.id}`, // Filter for current user's chats
            },
            async () => {
              // Fetch updated chat rooms when changes occur
              const updatedResult = await getChatRooms(profileData[0]?.id);
              setChatList(updatedResult?.data || []);
            }
          )
          .subscribe();

        // Clean up subscription when component unmounts
        return () => {
          supabase.removeChannel(channel);
        };
      }
    } catch (error) {
      console.log("Error fetching chat rooms:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const subscribeToChatRooms = async () => {
    const channel = supabase
      .channel(profileData[0]?.id)
      .on(
        "postgres_changes",
        { event: "INSERT", schema: "public", table: "chat_users" },
        async (payload) => {
          if (payload.new && payload.new.profileId === profileData[0].id) {
            const chatId = payload.new.chatId;
            const { error: chatError, data: chatData } = await supabase
              .from("chats")
              .select()
              .eq("id", chatId)
              .single();

            if (chatData) {
              setChatList((prevChatList) => [...prevChatList, chatData]);
            } else {
              console.error("No chat room data found");
            }
          } else {
            console.log(
              "Change received, but profileId does not match the channel id."
            );
          }
        }
      )
      .subscribe();

    return channel;
  };

  const getChatIds = async () => {
    const chatIds = chatList && chatList.map((chat) => chat.chatId);
    setChatIdList(chatIds);
  };

  const realtimeCreatedChats = async () => {
    const chatIds = chatIdList;
    const channel = supabase
      .channel(profileData[0]?.id)
      .on(
        "postgres_changes",
        { event: "UPDATE", schema: "public", table: "chats" },
        async (payload) => {
          if (payload.new && chatIds.includes(payload.new.id)) {
            const lastMessageData: LastMessageDataType = {
              chatId: payload.new.id,
              lastMessage: payload.new.lastMessage,
              lastMessageTime: payload.new.lastMessageSentTime,
            };
            const index = lastMessages.findIndex(
              (message) => message.chatId === payload.new.id
            );
            if (index !== -1) {
              lastMessages[index] = lastMessageData;
            } else {
              setLastMessages([...lastMessages, lastMessageData]);
            }
          }

          const { data: unreadCount, error: unreadError } = await supabase.rpc(
            "get_unread_messages_count",
            { profile_id: profileData[0]?.id }
          );
          setUnreadMessagesCount(unreadCount);
        }
      )
      .subscribe();

    return channel;
  };

  useEffect(() => {
    if (profileData.length > 0) {
      subscribeToChatRooms();
      realtimeCreatedChats();
    }
  }, [profileData]);

  useFocusEffect(
    useCallback(() => {
      fetchSavedChatRooms();
    }, [])
  );

  useEffect(() => {
    getChatIds();
  }, [chatList]);

  const onPress = () => {
    navigation.navigate(ScreenNames.SuggestionsScreen);
  };

  const {
    container,
    gradientView,
    innerGradientView,
    topGradientView,
    headingWrapper,
    heading,
  } = styles();

  const { width, height } = Dimensions.get("screen");
  return (
    <>
      <ImageBackground
        source={require("../../../../assets/splash_gradient.png")}
        style={container}
      >
        <View
          style={[
            topGradientView,
            {
              paddingTop: height > 800 ? (Platform.OS === "ios" ? 20 : 10) : 0,
            },
          ]}
        >
          <View style={{ paddingBottom: "5%" }}>
            <Text style={heading}>Messages</Text>
          </View>
          {isLoading ? (
            <ActivityIndicator
              style={{
                alignSelf: "center",
                justifyContent: "center",
                flex: 30,
              }}
              size="large"
              color={Colors.primary1000}
            />
          ) : chatList?.length > 0 ? (
            <ScrollView
              showsVerticalScrollIndicator={false}
              contentContainerStyle={{ flexGrow: 1 }}
            >
              <ChatMainItemList
                chatList={chatList}
                unreadMessagesCount={unreadMessagesCount || []}
                lastMessages={lastMessages}
                navigateToChat={navigateToChat}
              />
            </ScrollView>
          ) : (
            <View
              style={{
                alignItems: "center",
                justifyContent: "flex-start",
                flex: 14,
                flexDirection: "column",
                paddingTop: "20%",
                gap: 60,
              }}
            >
              <View
                style={{
                  alignItems: "center",
                  justifyContent: "flex-start",
                  width: "100%",
                }}
              >
                <Image
                  source={require("../../../../assets/chatIcon.png")}
                  style={{ width: 48, height: 48 }}
                />
                <Text
                  style={{
                    fontFamily: FontFamily.interRegular,
                    fontWeight: "400",
                    fontSize: FontSize.sizeSmall,
                    lineHeight: LineHeight.lineHeightSmall,
                    color: Colors.primary300,
                    marginRight: 10,
                    marginTop: 0,
                    textAlign: "center",
                    paddingTop: "5%",
                    paddingBottom: "10%",
                  }}
                >
                  You haven't started a conversation with anyone yet.
                </Text>
                <View style={{ width: "90%" }}>
                  <DButton title="Let's Start" onPress={onPress} isPrimary />
                </View>
              </View>
            </View>
          )}

          <BottomNavigationBar screenName={BottomNavigationScreens.MESSAGES} />
        </View>
      </ImageBackground>
    </>
  );
};

export default ChatMainScreen;
