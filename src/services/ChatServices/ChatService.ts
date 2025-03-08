import AsyncStorage from "@react-native-async-storage/async-storage";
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
        lastMessage: "",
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
  message: string,
  type: "TEXT" | "IMAGE",
  isRead: boolean
) => {
  try {
    const { data, error } = await supabase
      .from("chat_messages")
      .insert([
        {
          profileId: reqUser,
          chatId: chatId,
          message: message,
          timestamp: new Date(),
          isRead: isRead,
          type: type,
        },
      ])
      .select();

    return {
      success: true,
      message: error ? "Failed to create chat message" : "Chat message created",
      data: data,
    };
  } catch (error) {
    console.error("Error creating chat message:", error);
  }
};

export const updateLastMessage = async (
  chatId: string,
  userId: string,
  message: string
) => {
  try {
    const { data: updateData, error: updateError } = await supabase
      .from("chats")
      .update({
        lastMessage: message,
        updatedBy: userId,
        updatedOn: new Date(),
        lastMessageSentTime: new Date(),
      })
      .eq("id", chatId)
      .select();

    if (updateError) {
      console.error("Error updating last message in chat:", updateError);
      return {
        success: false,
        message: "Message created, but failed to update last message in chat",
        data: updateData,
      };
    }

    return {
      success: true,
      message: updateError
        ? "Failed to update last message"
        : "Last message updated",
      data: updateData,
    };
  } catch (error) {
    console.error("Error updating last message:", error);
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
          chat:chats(id, lastMessage,isBlocked),
          partner:profiles!inner(id, firstName, lastName, displayName, profile_pictures(blobUrl),deleted,onlineStatus,lastSeen)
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

export const setAllMessagesAsRead = async (userId: string, chatId: string) => {
  // Update all unread messages for the current user in the specified chat
  const { data, error } = await supabase
    .from("chat_messages")
    .update({ isRead: true })
    .eq("chatId", chatId) // Only update for the specified chat room
    .neq("profileId", userId) // Ensure it's only for the current user’s messages
    .eq("isRead", false) // Only update unread messages
    .select();

  const { error: updateError } = await supabase
    .from("chats")
    .update({ updatedOn: new Date().toISOString() })
    .eq("id", chatId);

  if (error) {
    console.error("Error marking messages as read:", error);
    return {
      success: false,
      message: "Failed to mark messages as read",
      data: null,
    };
  }
  return {
    success: true,
    message: "Messages marked as read successfully",
    data,
  };
};

export const setUnreadMessagesAsRead = async (
  userId: string,
  chatId: string
) => {
  try {
    const { error } = await supabase
      .from("chat_messages")
      .update({ isRead: true })
      .eq("chatId", chatId)
      .eq("profileId", userId)
      .eq("isRead", false);

    if (error) throw error;
    return { success: true };
  } catch (error) {
    console.error("Error updating unread messages:", error);
    return { success: false, message: error };
  }
};

export const getUnreadMessagesCount = async () => {
  const userId = await AsyncStorage.getItem("user_token");
  const { data, error } = await supabase.rpc("get_unread_messages_count", {
    profile_id: userId, // Pass the user ID as a parameter
  });

  if (error) {
    console.error("Error fetching unread messages count via RPC:", error);
    return {
      success: false,
      message: "Failed to fetch unread messages count",
      data: null,
    };
  }

  return {
    success: true,
    message: "Unread messages count fetched successfully",
    data,
  };
};

export const getChatUnmatchedByChatId = async (chatId: string) => {
  const { data, error } = await supabase
    .from("chats")
    .select("unMatched,isBlocked")
    .eq("id", chatId);

  if (error) {
    console.error("Error fetching last message time:", error);
    return {
      success: false,
      message: "Failed to fetch unmatched status",
      data: null,
    };
  }

  return {
    success: true,
    message: "Unmatched statuse fetched successfully",
    data,
  };
};

export const getChatLastMessageTimeByChatId = async (chatId: string) => {
  const { data, error } = await supabase
    .from("chats")
    .select("lastMessageSentTime")
    .eq("id", chatId);

  if (error) {
    console.error("Error fetching last message time:", error);
    return {
      success: false,
      message: "Failed to fetch last message time",
      data: null,
    };
  }

  return {
    success: true,
    message: "Last message time fetched successfully",
    data,
  };
};

//delete chat
export const deleteChat = async (chatId: string) => {
  console.log("chatId", chatId);
  try {
    // First delete all messages in the chat
    const { error: messagesError } = await supabase
      .from("chat_messages")
      .delete()
      .eq("chatId", chatId);

    if (messagesError) {
      console.error("Error deleting chat messages:", messagesError);
      return {
        success: false,
        message: "Failed to delete chat messages",
        data: null,
      };
    } else {
      // Then delete chat users
      const { error: usersError } = await supabase
        .from("chat_users")
        .delete()
        .eq("chatId", chatId);

      if (usersError) {
        console.error("Error deleting chat users:", usersError);
        return {
          success: false,
          message: "Failed to delete chat users",
          data: null,
        };
      } else {
        // Finally delete the chat itself
        const { data, error } = await supabase
          .from("chats")
          .delete()
          .eq("id", chatId);

        if (error) {
          console.error("Error deleting chat:", error);
          return {
            success: false,
            message: "Failed to delete chat",
            data: null,
          };
        } else {
          return {
            success: true,
            message: "Chat and related data deleted successfully",
            data,
          };
        }
      }
    }
  } catch (error) {
    console.error("Error deleting chat:", error);
    return {
      success: false,
      message: "An error occurred while deleting chat",
      data: null,
    };
  }
};

//update chat unMatched
export const updateChatUnMatched = async (chatId: string, value: boolean) => {
  try {
    const { data, error } = await supabase
      .from("chats")
      .update({
        unMatched: value,
      })
      .eq("id", chatId);

    if (error) {
      console.error("Error updating chat unmatched:", error);
      return {
        success: false,
        message: "Failed to update chat unmatched",
        data: null,
      };
    }

    return {
      success: true,
      message: "Chat updated successfully",
      data,
    };
  } catch (error) {
    console.error("Error updating chat unmatched:", error);
    return {
      success: false,
      message: "An error occurred while updating chat unmatched",
      data: null,
    };
  }
};

export const updateChatBlocked = async (chatId: string, value: boolean) => {
  try {
    const { data, error } = await supabase
      .from("chats")
      .update({
        isBlocked: value,
      })
      .eq("id", chatId);

    if (error) {
      console.error("Error updating chat unmatched:", error);
      return {
        success: false,
        message: "Failed to update chat block",
        data: null,
      };
    }

    return {
      success: true,
      message: "Chat updated successfully",
      data,
    };
  } catch (error) {
    console.error("Error updating chat unmatched:", error);
    return {
      success: false,
      message: "An error occurred while updating chat block",
      data: null,
    };
  }
};

export const getChatAllMedia = async (
  chatId: string,
  options: {
    page?: number;
    limit?: number;
    partnerId?: string | null;
    filterType?: "SENT_BY" | "RECEIVED_BY" | "ALL";
  } = {}
) => {
  // Default values
  const page = options.page || 1;
  const limit = options.limit || 20;
  const filterType = options.filterType || "ALL";
  const senderId = await AsyncStorage.getItem("user_token");
  const partnerId = options.partnerId;

  try {
    // Calculate the start and end indices for pagination
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit - 1;

    // Start building the query
    let query = supabase
      .from("chat_messages")
      .select("id, message, profileId, timestamp", { count: "exact" })
      .eq("chatId", chatId)
      .eq("type", "IMAGE");

    // Add filter by profileId if provided
    if (filterType !== "ALL") {
    
      if (senderId && filterType === "SENT_BY") {
        query = query.eq("profileId", senderId);
      }

      if (partnerId && filterType === "RECEIVED_BY") {
        query = query.eq("profileId", partnerId);
      }
    }

    // Add pagination and ordering
    const { data, error, count } = await query
      .order("timestamp", { ascending: false })
      .range(startIndex, endIndex);

    if (error) {
      console.error("Error fetching chat media:", error);
      return {
        success: false,
        message: "Failed to fetch chat media",
        data: null,
        pagination: {
          totalCount: 0,
          currentPage: page,
          limit,
          totalPages: 0,
        },
      };
    }


    return {
      success: true,
      message: "Chat media fetched successfully",
      data,
      pagination: {
        totalCount: count || 0,
        currentPage: page,
        limit,
        totalPages: count ? Math.ceil(count / limit) : 0,
      },
    };
  } catch (error) {
    console.error("Error getting chat media:", error);
    return {
      success: false,
      message: "An error occurred while fetching chat media",
      data: null,
      pagination: {
        totalCount: 0,
        currentPage: page,
        limit,
        totalPages: 0,
      },
    };
  }
};
