import { ReqUserInfo } from "../../dataTypes";
import { supabase } from "../../api/Supabase";

//Create chat room for user
export const createChatRoom = async (
  reqUser: ReqUserInfo,
  partnerId: string
) => {
  try {
    const { data: chats, error } = await supabase
      .from("chats")
      .insert({
        createdBy: reqUser.id,
        updatedBy: reqUser.id,
        lastMessage: "Hello",
      })
      .select();

    const chatsData = chats && chats.length > 0 ? chats[0] : null;

    //Create Chat Users
    if (chatsData) {
      console.log("chatsData", chatsData.id);
      const chatId = chatsData.id;

      const { data: chatUsers, error } = await supabase
        .from("chat_users")
        .insert([
          {
            chatId: chatId,
            profileId: reqUser.id,
            createdBy: reqUser.id,
            updatedBy: reqUser.id,
          },
          {
            chatId: chatId,
            profileId: partnerId,
            createdBy: reqUser.id,
            updatedBy: reqUser.id,
          },
        ])
        .select();

      console.log("chatUsers", chatUsers);
      console.log("error", error);
    } else {
      console.error("No chat data found");
    }

    console.log("chats", chats);
    console.log("error", error);

    return {
      success: true,
      message: error ? "Failed to create chat room" : "Chat room created",
      data: chatsData,
    };
  } catch (error) {
    console.error("Error creating chat room:", error);
  }
};

//Get created chat room in realtime
export const getChatRoom = async (channelId: string) => {
  try {
    const channel = await supabase
      .channel(channelId)
      .on(
        "postgres_changes",
        { event: "INSERT", schema: "public", table: "chat_users" },
        async (payload) => {
          console.log("Chat room created!", payload);
          if (payload.new && payload.new.profileId === channelId) {
            const chatId = payload.new.chatId;
            const { error: chatError, data: chatData } = await supabase
              .from("chats")
              .select()
              .eq("id", chatId)
              .single();

            if (chatData) {
              console.log("Chat room data:", chatData);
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
  } catch (error) {
    console.error("Error getting chat room:", error);
  }
};

//Send chat message within the Room
export const createChatMessage = async (
  reqUser: string,
  chatId: string,
  message: string
) => {
  try {
    console.log("chatId", chatId);
    const { data, error } = await supabase
      .from("chat_messages")
      .insert([
        {
          profileId: reqUser,
          chatId: chatId,
          message: message,
          timestamp: new Date(),
        },
      ])
      .select();

    console.log("data", data);
    console.log("error", error);

    return {
      success: true,
      message: error ? "Failed to create chat message" : "Chat message created",
      data: data,
    };
  } catch (error) {
    console.error("Error creating chat message:", error);
  }
};

//Get Chat Room Messages in realtime
export const getChatMessages = async (chatId: string, userId: string) => {
  try {
    const chatMessages = await supabase
      .channel(chatId)
      .on(
        "postgres_changes",
        {
          event: "INSERT",
          schema: "public",
          table: "chat_messages",
          filter: `chatId=eq.${chatId}`,
        },
        (payload) => {
          console.log("Message received!", payload);
          if (payload.new && payload.new.profileId === userId) {
            console.log("Message sent by me:", payload.new.message);
          } else {
            console.log("Message sent by someone else:", payload.new.message);
          }
        }
      )
      .subscribe();
  } catch (error) {
    console.error("Error getting chat messages:", error);
  }
};

//Get all messages in chat room
export const getAllChatMessages = async (chatId: string) => {
  try {
    const { data: chatMessages, error } = await supabase
      .from("chat_messages")
      .select()
      .eq("chatId", chatId);

    return {
      success: true,
      message: error ? "Failed to get chat messages" : "Chat messages fetched",
      data: chatMessages,
    };
  } catch (error) {
    console.error("Error getting all chat messages:", error);
  }
};

//Get all saved chat rooms for user
export const getChatRooms = async (userId: string) => {
  try {
    // First, find all chat IDs where the current user is a participant

    const { data: userChats, error: userError } = await supabase

      .from("chat_users")

      .select("chatId")

      .eq("profileId", userId);

    if (userError || !userChats) {
      console.error("Error fetching user chat IDs:", userError);

      return {
        success: false,

        message: "Failed to fetch user chat IDs",

        data: null,
      };
    }

    const chatIds = userChats.map((chat) => chat.chatId);

    // Get chats where the user is not the `profileId` but is part of the same `chatId`

    const { data: chats, error } = await supabase

      .from("chat_users")

      .select(
        `

          chatId,

          profileId,

          chat:chats(id, lastMessage),

          partner:profiles!inner(id, firstName, lastName, displayName, profile_pictures(blobUrl))

        `
      )

      .in("chatId", chatIds)

      .neq("profileId", userId); // Exclude the current user's profile

    if (error) {
      console.error("Error fetching chats and partner profiles:", error);

      return {
        success: false,

        message: "Failed to fetch chats",

        data: null,
      };
    }

    return {
      success: true,

      message: "Chats fetched successfully",

      data: chats, // Contains chat info and partner's profile
    };
  } catch (error) {
    console.error("Error getting chat rooms:", error);

    return {
      success: false,

      message: "An error occurred while fetching chat rooms",

      data: null,
    };
  }
};
