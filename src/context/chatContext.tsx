"use client";

import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from "react";
import SocketService from "@/services/socketService";
import { getLsUser } from "@/services/localStorageService";
import axios from "axios";

export interface Message {
  id: string;
  roomId: string;
  senderId: string;
  receiverId: string;
  message: string;
  bodyType: "text" | "image" | "file";
  timestamp: Date;
  isDelivered: boolean;
  isRead: boolean;
  senderName?: string;
  senderAvatar?: string;
}

export interface ChatRoom {
  id: string;
  participants: string[];
  lastMessage?: Message;
  unreadCount: number;
  isTyping: boolean;
  typingUser?: string;
}

interface ChatContextType {
  messages: { [roomId: string]: Message[] };
  chatRooms: { [roomId: string]: ChatRoom };
  onlineUsers: any;
  currentRoomId: string | null;
  isConnected: boolean;
  sendMessage: (
    roomId: string,
    receiverId: string,
    message: string,
    bodyType?: "text" | "image" | "file"
  ) => void;
  joinRoom: (roomId: string) => void;
  leaveRoom: (roomId: string) => void;
  markMessageAsRead: (messageId: string, roomId: string) => void;
  setCurrentRoom: (roomId: string | null) => void;
  setCurrentRoomId: (roomId: string | null) => void;
  setRequesterCount: any;
  requesterCount: any;
  sendTyping: (roomId: string, isTyping: boolean) => void;
  loadChatHistory: (roomId: string) => Promise<void>;
  setChatRooms: any
  setMessages: React.Dispatch<
    React.SetStateAction<{ [roomId: string]: Message[] }>
  >;
}

const ChatContext = createContext<ChatContextType | undefined>(undefined);

export const useChatContext = () => {
  const context = useContext(ChatContext);
  if (!context) {
    throw new Error("useChatContext must be used within a ChatProvider");
  }
  return context;
};

interface ChatProviderProps {
  children: ReactNode;
}

export const ChatProvider: React.FC<ChatProviderProps> = ({ children }) => {
  const [messages, setMessages] = useState<{ [roomId: string]: Message[] }>({});
  const [chatRooms, setChatRooms] = useState<{ [roomId: string]: ChatRoom }>(
    {}
  );
  const [requesterCount, setRequesterCount] = useState<any>({});
  const [onlineUsers, setOnlineUsers] = useState<any>([]);
  const [currentRoomId, setCurrentRoomId] = useState<any>(null);
  const [isConnected, setIsConnected] = useState(false);
  const [socketService] = useState(() => SocketService.getInstance());

  const user = getLsUser()?.user;

  // 1️⃣ Connect to socket on user login
  useEffect(() => {
    if (user?.id) {
      socketService.connect(user.id.toString());
      setupSocketListeners(); // Setup other listeners (online users, etc)

      // Check connection status
      const checkConnection = setInterval(() => {
        setIsConnected(socketService.isConnected());
      }, 1000);

      return () => {
        clearInterval(checkConnection);
        // socketService.disconnect();
      };
    }
  }, [socketService.socket?.id]);

  // 2️⃣ Setup message listener (depends on currentRoomId)
  useEffect(() => {
    // When a message arrives
    socketService.onMessage((data: any) => {
      if (!data) return;
      setMessages((prev) => {
        return {
          ...prev,
          [data.roomId]: [...(prev[data.roomId] || []), data],
        };
      });


      // Update chat list
      setChatRooms((prev) => {
        const existingRoom = prev[data.roomId] || {
          id: data.roomId,
          participants: [],
          unreadCount: 0,
          isTyping: false,
        };

        return {
          ...prev,
          [data.roomId]: {
            ...existingRoom,
            lastMessage: data,
            unreadCount:
              currentRoomId == data.roomId
                ? 0
                : existingRoom.unreadCount + 1,
          },
        };
      });
    });
    socketService.myCountUnreadMessage((data: any) => {
      setChatRooms((prev) => {
        const existingRoom = prev[data.roomId] || {
          unreadCount: 0,
        };

        return ({
          ...prev,
          [data.roomId]: {
            ...existingRoom,
            lastMessage: data.lastMessage,
            unreadCount:
              currentRoomId == data.roomId
                ? 0
                : data.count,
          },
        });
      });
    });
    socketService.onRequesterCount((data: any) => {
      setRequesterCount((prev: any) => {
        // const existingRoom = prev[data.roomId] || {
        //   unreadCount: 0,
        // };
        // console.log("existingRoom", currentRoomId, `${data.roomId}${data.userID}`);
        return {
          ...prev,
          ...data,
          lastMessage: data.lastMessage,
          unreadCount:
            currentRoomId == `${data.roomId}${data.userID}`
              ? 0
              : data.count,
        }

      });
      // setChatRooms((prev) => ({
      //   ...prev,
      //   [data.roomId]: {
      //     ...prev[data.roomId],
      //     unreadCount: data.count,
      //   },
      // }));
    });
    // socketService.onMessageRead((data) => {
    //   setMessages((prev) => {
    //     const updatedMessages = { ...prev };
    //     Object.keys(updatedMessages).forEach((roomId) => {
    //       updatedMessages[roomId] = updatedMessages[roomId].map((msg) => {
    //         return msg.id === data.messageId ? { ...msg, isView: true } : msg
    //       }

    //       );
    //     });
    //     return updatedMessages;
    //   });
    // });
  }, [currentRoomId, socketService.socket?.id]);

  // 🧠 Setup other socket listeners
  const setupSocketListeners = () => {

    // Online/offline users
    socketService.onUserOnline(({ userId, onlineUsersArray, isOnline }) => {
      setOnlineUsers(onlineUsersArray);
    });

    // socketService.onOnlineUserList((list: any) => {
    //   setOnlineUsers(new Set(list.map(String)));
    // });



    // Typing indicators
    socketService.onTyping((data) => {
      setChatRooms((prev) => ({
        ...prev,
        [data.roomId]: {
          ...prev[data.roomId],
          isTyping: data.isTyping,
          typingUser: data.isTyping ? data.userId : undefined,
        },
      }));
    });

    // Delivery confirmation
    socketService.onMessageDelivered((data) => {
      setMessages((prev) => {
        const updatedMessages = { ...prev };
        Object.keys(updatedMessages).forEach((roomId) => {
          updatedMessages[roomId] = updatedMessages[roomId].map((msg) =>
            msg.id === data.messageId ? { ...msg, isView: true } : msg
          );
        });
        return updatedMessages;
      });
    });

    // Listen for message read confirmations

  };

  const sendMessage = (
    roomId: string,
    receiverId: string,
    message: string,
    bodyType: "text" | "image" | "file" = "text"
  ) => {
    const user = getLsUser()?.user;
    if (!user?.id) return;

    const messageData = {
      roomId,
      // senderId: user.id.toString(),
      receiverId,
      message,
      bodyType,
      timestamp: new Date(),
    };

    socketService.sendMessage(messageData);
  };

  const joinRoom = (roomId: string) => {
    socketService.joinRoom(roomId);

    // Initialize room if it doesn't exist
    if (!chatRooms[roomId]) {
      setChatRooms((prev) => ({
        ...prev,
        [roomId]: {
          id: roomId,
          participants: [],
          unreadCount: 0,
          isTyping: false,
        },
      }));
    }
  };

  const leaveRoom = (roomId: string) => {
    socketService.leaveRoom(roomId);
  };

  const markMessageAsRead = (messageId: string, roomId: string) => {
    socketService.markMessageAsRead(messageId, roomId);

    // Reset unread count for the room
    setChatRooms((prev) => ({
      ...prev,
      [roomId]: {
        ...prev[roomId],
        unreadCount: 0,
      },
    }));
  };

  const setCurrentRoom = (roomId: string | null) => {
    if (currentRoomId && currentRoomId !== roomId) {
      // 1. Leave the PREVIOUS room
      socketService.leaveRoom(currentRoomId);
    } // 2. Set the NEW room ID state

    setCurrentRoomId(roomId);

    if (roomId) {
      // ✅ FIX: Use the 'roomId' parameter (the new room) to join the room
      socketService.joinRoom(roomId); // Mark all messages in this room as read logic...

      const roomMessages = messages[roomId] || [];
      roomMessages.forEach((msg) => {
        if (!msg.isRead && msg.senderId !== getLsUser()?.user?.id?.toString()) {
          markMessageAsRead(msg.id, roomId);
        }
      });
    }
  };

  const sendTyping = (roomId: string, isTyping: boolean) => {
    socketService.sendTyping(roomId, isTyping);
  };

  const loadChatHistory = async (roomId: string) => {
    // This would typically fetch chat history from your API
    // For now, we'll just initialize an empty array if it doesn't exist
    if (!messages[roomId]) {
      setMessages((prev) => ({
        ...prev,
        [roomId]: [],
      }));
    }
  };

  const value: ChatContextType = {
    messages,
    chatRooms,
    onlineUsers,
    currentRoomId,
    isConnected,
    sendMessage,
    joinRoom,
    leaveRoom,
    markMessageAsRead,
    setCurrentRoom,
    setCurrentRoomId,
    setRequesterCount,
    requesterCount,
    sendTyping,
    loadChatHistory,
    setChatRooms,
    setMessages,
  };

  return <ChatContext.Provider value={value}>{children}</ChatContext.Provider>;
};
