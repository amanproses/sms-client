"use client";

import CustomText from "@/commonUI/Text";
import React, { useState, useEffect, useRef, useMemo, useCallback } from "react";
import { useForm } from "react-hook-form";
import { FiSend } from "react-icons/fi";
import { HiPaperClip } from "react-icons/hi";
import { useChatContext } from "@/context/chatContext";
import { getLsUser } from "@/services/localStorageService";
import TypingIndicator from "./TypingIndicator";
import { handleServerError, toastAlert } from "@/utils/helpers";
import api from "@/utils/api";
import SocketService from "@/services/socketService";
import ChatInput from "./ChatInput";
import FilePreview from "./FilePreview";
import MessageGroup from "./MessageGroup";
import { FaCheck } from "react-icons/fa";
import { IoClose } from "react-icons/io5";
import { publicPathName } from "@/utils/constants";

const ChatArea = ({
  selectedContact,
  selectedContribution,
  activeTab,
}: // userMessageList,
  // setUserMessageList,
  any) => {
  const { register, reset } = useForm({
    defaultValues: {
      message: "",
    },
  });

  // Use ref to track message without causing re-renders
  const messageRef = useRef<HTMLInputElement>(null);
  const [messageDisplay, setMessageDisplay] = useState("");

  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  //@ts-ignore
  const typingTimeoutRef = useRef<NodeJS.Timeout>();
  const [socketService] = useState(() => SocketService.getInstance());

  const [userMessageList, setUserMessageList] = useState<any>([]);

  // File preview state
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [fileTypes, setFileTypes] = useState<("file" | "image")[]>([]); // Track type for each file
  const [filePreviews, setFilePreviews] = useState<string[]>([]);
  const [isDragOver, setIsDragOver] = useState(false);
  const messagesAreaRef = useRef<HTMLDivElement>(null);

  const {
    messages,
    chatRooms,
    onlineUsers,
    currentRoomId,
    isConnected,
    sendMessage: sendChatMessage,
    setCurrentRoom,
    sendTyping,
    loadChatHistory,
    leaveRoom,
    sendMessage
  } = useChatContext();

  const user = getLsUser()?.user;

  const roomId = useMemo(() => {
    let roomId: string | null = null;
    if (!user?.id || !selectedContact?.id || !selectedContribution?.id)
      return roomId;

    if (activeTab === "myRequests") {
      roomId = `${user?.id}${selectedContribution?.id}${selectedContact.userID}`;

    } else {
      roomId = `${selectedContact.id}${selectedContribution?.id}${user?.id}`;

    }
    setCurrentRoom(roomId);

    return roomId;
  }, [
    user?.id,
    selectedContact?.id,
    selectedContact?.userID,
    selectedContribution?.id,
  ]);

  const currentMessages = useMemo(() => {
    if (!roomId) return [];
    // Combine API fetched messages + socket messages
    const apiMessages = userMessageList || [];
    const allMessages = [...apiMessages];

    // Sort by timestamp
    return allMessages.sort(
      (a, b) =>
        new Date(a.timestamp || a.createdAt).getTime() -
        new Date(b.timestamp || b.createdAt).getTime()
    );
  }, [roomId, userMessageList]);


  const currentRoom = roomId ? chatRooms[roomId] : null;



  const contactId = activeTab === "myRequests" ? selectedContact?.userID.toString() : selectedContact?.id?.toString();
  const isContactOnline = contactId ? onlineUsers.includes(contactId) : false;




  useEffect(() => {
    scrollToBottom();
  }, [currentMessages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  // Track current room for cleanup
  const currentRoomRef = useRef<string | null>(null);

  // Update ref when roomId changes
  useEffect(() => {
    currentRoomRef.current = roomId;
  }, [roomId]);

  // Leave room when component unmounts (user navigates away)
  useEffect(() => {
    return () => {
      // This cleanup function runs ONLY when ChatArea component unmounts
      const roomToLeave = currentRoomRef.current;
      if (roomToLeave) {
        leaveRoom(roomToLeave);
      }
    };
  }, [activeTab]); // No roomId dependency!

  // 2️⃣ Fetch message list from API when user/contact/contribution changes
  useEffect(() => {
    if (!roomId) return;

    const fetchMessages = async () => {
      try {
        const response = await api.get(`/message/messageByUser`, {
          params: {
            currentUserId: user?.id,
            userId: activeTab === "myRequests" ? selectedContact.userID : selectedContact?.id,
            itemId: selectedContribution?.id,
          },
        });

        const messages = (response?.data?.data || []).sort(
          (a: any, b: any) =>
            new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
        );

        setUserMessageList(messages);
      } catch (error) {
        handleServerError(error);
      }
    };

    fetchMessages();
  }, [roomId]);

  // 3️⃣ Append new socket messages to userMessageList (only when a new message arrives)
  useEffect(() => {

    if (!roomId) return;
    const socketMessages = messages[roomId] || [];
    if (socketMessages.length === 0) return;

    // Get the latest socket message
    const latestSocketMessage = socketMessages[socketMessages.length - 1];

    // Check if this message is already in userMessageList
    const messageExists = userMessageList.some(
      (msg: any) => msg.id === latestSocketMessage.id
    );
    // If it's a new message with content, append it
    if (!messageExists && (latestSocketMessage as any).body) {
      setUserMessageList((prev: any) => [...prev, latestSocketMessage]);
    }
  }, [roomId, messages]);

  useEffect(() => {
    if (!roomId || !userMessageList.length) return;


    const unreadMessages = userMessageList.filter(
      (msg: any) => Number(msg.receiverID) === Number(user?.id) && !msg.isView
    );

    unreadMessages.forEach((msg: any) => {
      socketService.markMessageAsRead(msg.id, roomId);
    });
  }, [roomId, userMessageList]);

  useEffect(() => {
    socketService.onMessageRead(({ messageId }) => {
      setUserMessageList((prev: any) =>
        prev.map((msg: any) =>
          Number(msg.id) === Number(messageId) ? { ...msg, isView: true } : msg
        )
      );
    });
  }, [messages]);

  const groupedMessages = useMemo(() => {
    if (!currentMessages?.length) return [];

    const grouped = currentMessages.reduce((acc: any, msg: any) => {
      const dateValue = msg.timestamp || msg.createdAt;
      const dateObj = new Date(dateValue);

      // 👇 skip or default if date is invalid
      if (isNaN(dateObj.getTime())) {
        return acc;
      }

      const dateKey = dateObj.toISOString().split("T")[0];

      if (!acc[dateKey]) acc[dateKey] = [];
      acc[dateKey].push(msg);
      return acc;
    }, {});

    return Object.entries(grouped);
  }, [currentMessages]);

  const handleSendMessage = async () => {
    try {
      // If files are selected, send files
      if (selectedFiles.length > 0 && fileTypes.length > 0 && roomId && selectedContact) {
        await handleSendFiles();
        return;
      }

      // Get message from ref (no re-render needed)
      const messageText = messageRef.current?.value.trim() || "";

      // Otherwise send text message
      if (messageText && roomId && selectedContact) {
        sendChatMessage(
          roomId,
          activeTab === "myRequests"
            ? selectedContact.userID.toString()
            : selectedContact.id.toString(),
          messageText
        );

        let payload: any = {
          senderID: user?.id,
          receiverID:
            activeTab === "myRequests"
              ? selectedContact.userID
              : selectedContact.id,
          body: messageText,
          itemId: selectedContribution?.id,
          roomId: roomId,
          bodyType: "text",
          activeTab: activeTab,
        };

        let mess: any = await api.post(`/message/sendMessage`, payload);

        // Clear input
        if (messageRef.current) {
          messageRef.current.value = "";
          setMessageDisplay("");
        }
        reset({ message: "" });
        handleStopTyping();
      }
    } catch (error) {
      handleServerError(error);
    }
  };



  const handleStopTyping = () => {
    if (isTyping && roomId) {
      setIsTyping(false);
      sendTyping(roomId, false);
    }
    if (typingTimeoutRef.current) {
      clearTimeout(typingTimeoutRef.current);
    }
  };

  // Handle file selection - show preview instead of uploading immediately
  const handleFileSelect = (event: any, type: "file" | "image") => {
    const files = Array.from(event.target.files) as File[];
    if (!files) return;

    let allowedExtensions: any;

    if (type === "image") {
      allowedExtensions = ["jpeg", "jpg", "png", "JPEG", "JPG", "PNG"];
    } else {
      allowedExtensions = ["pdf", "doc", "docx", "xlsx", "xls"];
    }

    const validFiles = files.filter((file) => {
      const fileName = file.name.toLowerCase();
      const ext = fileName.split(".").pop();

      if (!ext || !allowedExtensions.includes(ext)) {
        toastAlert(
          "error",
          `${file.name} is not a valid ${type} (only ${allowedExtensions.join(", ")} allowed).`
        );
        return false;
      }
      return true;
    });

    if (validFiles.length === 0) return;

    // Generate previews
    const previews: string[] = [...filePreviews]; // Start with existing previews
    validFiles.forEach((file) => {
      if (type === "image") {
        const reader = new FileReader();
        reader.onload = (e) => {
          previews.push(e.target?.result as string);
          if (previews.length === selectedFiles.length + validFiles.length) {
            setFilePreviews(previews);
          }
        };
        reader.readAsDataURL(file);
      } else {
        // For files, just show the file name
        previews.push(file.name);
        if (previews.length === selectedFiles.length + validFiles.length) {
          setFilePreviews(previews);
        }
      }
    });

    // Append new files to existing ones
    setSelectedFiles((prev) => [...prev, ...validFiles]);
    // Add file type for each new file
    setFileTypes((prev) => [...prev, ...validFiles.map(() => type)]);
  };

  // Send the selected files
  const handleSendFiles = async () => {
    if (!selectedFiles.length || !roomId || !selectedContact) return;

    try {
      // Send each file with its own type
      for (let i = 0; i < selectedFiles.length; i++) {
        const file = selectedFiles[i];
        const fileType = fileTypes[i];

        // 👇 Create FormData for each file
        const formData = new FormData();

        // ✅ Append file
        formData.append("docs", file);

        // ✅ Append text fields
        formData.append("senderID", user?.id);
        formData.append(
          "receiverID",
          activeTab === "myRequests" ? selectedContact.userID : selectedContact.id
        );
        formData.append("itemId", selectedContribution?.id);
        formData.append("roomId", roomId);
        formData.append("bodyType", fileType);
        formData.append("activeTab", activeTab);

        // 👇 Call your existing message API
        await api.post("/message/sendMessage", formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
      }

      // ✅ Reset file state
      setSelectedFiles([]);
      setFileTypes([]);
      setFilePreviews([]);
    } catch (err) {
      handleServerError(err);
    }
  };



  // Drag and drop handlers
  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(false);

    const files = Array.from(e.dataTransfer.files) as File[];
    if (!files.length) return;

    // Determine file type based on first file
    const firstFile = files[0];
    const fileName = firstFile.name.toLowerCase();
    const ext = fileName.split(".").pop();

    let type: "file" | "image" = "file";
    const imageExtensions = ["jpeg", "jpg", "png"];
    const fileExtensions = ["pdf", "doc", "docx", "xlsx", "xls"];

    if (imageExtensions.includes(ext || "")) {
      type = "image";
    } else if (fileExtensions.includes(ext || "")) {
      type = "file";
    } else {
      toastAlert("error", "Unsupported file type. Please upload images or documents.");
      return;
    }

    // Check if all files are of the same type
    const allSameType = files.every((file) => {
      const fName = file.name.toLowerCase();
      const fExt = fName.split(".").pop();
      if (type === "image") {
        return imageExtensions.includes(fExt || "");
      } else {
        return fileExtensions.includes(fExt || "");
      }
    });

    if (!allSameType) {
      toastAlert("error", "Please drop files of the same type (all images or all documents).");
      return;
    }

    // Use the same file select handler
    const event = {
      target: {
        files: files,
      },
    };
    handleFileSelect(event, type);
  };

  const onChnageMessage = (e: any) => {
    setMessageDisplay(e);

    // send socket throw
    if (roomId) {
      sendTyping(roomId, true);
      setIsTyping(true);
      // if (typingTimeoutRef.current) {
      //   clearTimeout(typingTimeoutRef.current);
      // }
      typingTimeoutRef.current = setTimeout(handleStopTyping, 1000);
    }
  };

  // Handle clipboard paste for images
  const handlePaste = useCallback((event: ClipboardEvent) => {
    const items = event.clipboardData?.items;
    if (!items) return;

    // Look for image items in clipboard
    for (let i = 0; i < items.length; i++) {
      const item = items[i];

      // Check if the item is an image
      if (item.type.startsWith('image/')) {
        event.preventDefault();

        const file = item.getAsFile();
        if (file) {

          // Create a synthetic event to use existing handleFileSelect logic
          const syntheticEvent = {
            target: {
              files: [file]
            }
          };

          handleFileSelect(syntheticEvent, "image");
        }
        break; // Only handle the first image found
      }
    }
  }, []);

  // Add paste event listener
  useEffect(() => {
    // Add event listener to the document
    document.addEventListener('paste', handlePaste);

    return () => {
      // Cleanup event listener
      document.removeEventListener('paste', handlePaste);
    };
  }, [handlePaste]);

  if (!selectedContact && !selectedContribution) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center text-gray-500">
        <div className="text-cente flex flex-col justify-center items-center">
          <div className="w-20 h-20 bg-gray-200 rounded-full flex items-center justify-center mb-4">
            <FiSend className="w-8 h-8 text-gray-400" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            No conversation selected
          </h3>
          <p className="text-sm text-gray-500">
            Choose a conversation from the sidebar to start messaging
          </p>
          {!isConnected && (
            <div className="mt-4 px-4 py-2 bg-red-100 text-red-700 rounded-lg text-sm">
              ⚠️ Not connected to chat server
            </div>
          )}
        </div>
      </div>
    );
  }

  const displayEntity =
    activeTab === "myRequests" ? selectedContact?.User : selectedContact;

  if (!displayEntity) {
    return (
      <div className="flex-1 flex items-center justify-center text-gray-500">
        <div className="text-center">
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            Select a requester
          </h3>
          <p className="text-sm text-gray-500">
            Choose a requester to start messaging
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col border border-stroke-color rounded-xl">
      {/* Chat Header */}
      <div className="p-4 border-b border-stroke-color bg-white shadow-sm rounded-t-xl rounded-b-xl">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div
                className={`w-10 h-10 ${displayEntity.avatarColor || "bg-gray-300"
                  } rounded-full flex items-center justify-center text-white font-medium text-sm`}
              >
                {displayEntity?.name?.charAt(0)}
              </div>
              {/* Online Status Indicator */}
              {isContactOnline && (
                <div className="absolute -bottom-0 -right-0 w-4 h-4 flex items-center justify-center bg-green-500 border-2 border-white rounded-full">
                  <FaCheck className="text-white" size={9} />
                </div>
              )}
              {!isContactOnline && (
                <div className="absolute -bottom-0 -right-0 w-4 h-4 flex items-center justify-center bg-gray-500 border-2 border-white rounded-full">
                  <IoClose className="text-white" size={9} />
                </div>
              )}
            </div>
            <div>
              <CustomText className="font-semibold text-gray-900">
                {displayEntity?.name}
              </CustomText>
              <CustomText className="text-sm text-gray-500">
                {isContactOnline ? "Online" : "Offline"}
              </CustomText>
            </div>
          </div>

          {/* Connection Status */}
          {/* <div className="flex items-center gap-2">
            <div
              className={`w-2 h-2 rounded-full ${
                isConnected ? "bg-green-500" : "bg-red-500"
              }`}
            ></div>
            <span className="text-xs text-gray-500">
              {isConnected ? "Connected" : "Disconnected"}
            </span>
          </div> */}
        </div>
      </div>

      {/* Chat Messages Area */}
      <div
        ref={messagesAreaRef}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        style={{backgroundImage: `url(${publicPathName}/messagebg.png)`, backgroundSize: 80,}}
        className={`flex-1 overflow-y-auto bg-gray-50 p-4 transition-all relative ${isDragOver ? "bg-blue-50 border-2 border-dashed border-blue-400" : ""
          }`}
      >
        {/* Drag and Drop Overlay */}
        {isDragOver && (
          <div className="absolute inset-0 flex items-center justify-center bg-blue-50 bg-opacity-90 rounded-lg pointer-events-none">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <HiPaperClip className="w-8 h-8 text-blue-500" />
              </div>
              <p className="text-lg font-semibold text-blue-700">Drop files here</p>
              <p className="text-sm text-blue-600">Images or documents</p>
            </div>
          </div>
        )}

        {userMessageList.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-gray-500">
            <div className="text-center flex flex-col justify-center items-center">
              <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mb-4">
                <FiSend className="w-6 h-6 text-gray-400" />
              </div>
              <h3 className="text-lg font-medium text-gray-700 mb-2">
                Start a conversation
              </h3>
              <p className="text-sm text-gray-500">
                Send a message to {displayEntity.name}
              </p>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="space-y-4">
              {groupedMessages.map(([date, msgs]: any) => (
                <MessageGroup
                  key={date}
                  date={date}
                  messages={msgs}
                  userId={user?.id}
                />
              ))}
            </div>

            <TypingIndicator
              userName={displayEntity.name}
              isVisible={
                currentRoom?.isTyping &&
                currentRoom?.typingUser !== user?.id?.toString()
              }
            />

            <div ref={messagesEndRef} />
          </div>
        )}
      </div>

      {/* Message Input */}
      <div className="border-t-0 border-stroke-color rounded-b-xl rounded-t-xl">
        {/* File Preview Component */}
        <FilePreview
          selectedFiles={selectedFiles}
          fileTypes={fileTypes}
          onRemoveFile={(idx) => {
            setSelectedFiles((prev) => prev.filter((_, i) => i !== idx));
            setFileTypes((prev) => prev.filter((_, i) => i !== idx));
            setFilePreviews((prev) => prev.filter((_, i) => i !== idx));
          }}
        />

        {/* Chat Input Component */}
        <ChatInput
          messageDisplay={messageDisplay}
          selectedFiles={selectedFiles}
          isConnected={isConnected}
          onSendMessage={handleSendMessage}
          onFileSelect={handleFileSelect}
          onMessageChange={onChnageMessage}
          messageRef={messageRef}
        />

        {/* Connection Status Warning */}
        {!isConnected && (
          <div className="p-4 text-xs text-red-500 text-center">
            ⚠️ Not connected to chat server. Messages may not be delivered.
          </div>
        )}
      </div>
    </div>
  );
};

export default ChatArea;
