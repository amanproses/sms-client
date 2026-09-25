"use client";

import CustomText from "@/commonUI/Text";
import { useChatContext } from "@/context/chatContext";
import React, { useEffect, useMemo, useState } from "react";
import { getLsUser } from "@/services/localStorageService";
import { format, isToday, isYesterday } from "date-fns";


const RequestsList = ({
  requests,
  onSelectRequest,
  selectedRequest,
  selectedContribution,
  activeTab,
}: any) => {

  const { chatRooms, setChatRooms, currentRoomId } = useChatContext();
  const [apiReqData, setApiReqData] = useState<any>();
  const user = getLsUser()?.user;

  useEffect(() => {
    setApiReqData(requests);
  }, [requests]);
  // Calculate unread count for each request from chatRooms

  const requestsWithUnreadCount = useMemo(() => {

    const requestsWithUnreadCounttest = apiReqData?.map((request: any) => {
      // Construct roomId based on activeTab (same logic as ChatArea)
      let roomId: string;
      if (activeTab === "myRequests") {
        roomId = `${user?.id}${selectedContribution?.id}${request.userID}`;
      } else {
        roomId = `${request.id}${selectedContribution?.id}${user?.id}`;
      }
      // Get unread count from chatRooms (socket messages)
      // Add API unread count + socket unread count

      const apiUnreadCount = request?.unreadCount || 0;
      const socketUnreadCount = chatRooms[roomId]?.unreadCount || 0;
      const unreadCount = apiUnreadCount + socketUnreadCount;
      const lastMessage = chatRooms[roomId]?.lastMessage;
      const finalData = {
        ...request,
        unreadCount: currentRoomId == roomId ? 0 : unreadCount,
      }
      if (lastMessage) {
        finalData.lastMessage = lastMessage;
      }
      return finalData;
    });
    setApiReqData(requestsWithUnreadCounttest);
  }, [requests, chatRooms, user?.id, selectedContribution?.id, activeTab]);

  const setCount = () => {

    setChatRooms((prev: any) => {
      if (!currentRoomId) return prev;
      const existingRoom = prev[currentRoomId] || {
        unreadCount: 0,
      };

      return ({
        ...prev,
        [currentRoomId]: {
          ...existingRoom,
          unreadCount: 0,
        },
      });
    });
    // when i click on request then unread count should be 0
    apiReqData?.forEach((request: any) => {
      if (request?.id == selectedRequest?.id) {
        request.unreadCount = 0;
      }
    });
    if (apiReqData)
      setApiReqData([...apiReqData]);

  }

  useEffect(() => {
    setCount();
  }, [selectedRequest]);
  // const formatMessageTime = (timestamp: any) => {
  //   if (!timestamp) return "";
  //   const date = new Date(timestamp);

  //   if (isToday(date)) {
  //     return format(date, "HH:mm");
  //   } else if (isYesterday(date)) {
  //     return `Yesterday ${format(date, "HH:mm")}`;
  //   } else {
  //     return format(date, "MMM dd, HH:mm");
  //   }
  // };

  const formatMessageTime = (timestamp: any) => {
    if (!timestamp) return "";
    const date = new Date(timestamp);
    const currentDate = new Date();
  
    // Start of current week (Monday)
    const startOfWeek = new Date(currentDate);
    startOfWeek.setDate(currentDate.getDate() - ((currentDate.getDay() + 6) % 7));
    startOfWeek.setHours(0, 0, 0, 0);
  
    // End of current week (Sunday)
    const endOfWeek = new Date(startOfWeek);
    endOfWeek.setDate(startOfWeek.getDate() + 6);
    endOfWeek.setHours(23, 59, 59, 999);  
  
    const isCurrentWeek = date >= startOfWeek && date <= endOfWeek;
  
    if (isToday(date)) {
      return format(date, "HH:mm"); // only time
    } else if (isYesterday(date)) {
      return "Yesterday"; // only text
    } else if (isCurrentWeek) {
      return format(date, "EEEE"); // weekday only
    } else {
      return format(date, "MMM dd, yyyy"); // full date
    }
  };

  return (
    <div className="space-y-2 overflow-y-auto mt-2 px-4">
      {apiReqData?.map((request: any) => (
        <div
          key={request?.id}
          className={`flex rounded-xl gap-3 py-3 px-3  bg-primary/0 hover:bg-primary/10 cursor-pointer ${selectedRequest?.id === request?.id ? "bg-secondary! text-white!" : ""
            } ${request?.unreadCount > 0 && ("text-primary")}`}
          onClick={() => { onSelectRequest(request) }}
        >
          <div
            className={`w-10 h-10 min-w-10  rounded-full flex items-center justify-center bg-white text-black font-medium text-sm border border-accent`}
          >
            {request?.name?.charAt(0)}
          </div>
          <div className="flex-1">
            <CustomText className="font-medium">{request?.name}</CustomText>
            <CustomText className="text-sm">{request.lastMessage?.body.length > 20 ? request.lastMessage?.body.slice(0, 20) + "..." : request.lastMessage?.body}</CustomText>
          </div>
          <div>
            <div className={`text-xs text-gray-400 ${selectedRequest?.id === request?.id ? "text-white!" : ""
            } ${request?.unreadCount > 0 && ("text-primary")}`}>{formatMessageTime(request.lastMessage?.createdAt)}
            </div>
            <div className="text-right">
              {request?.unreadCount > 0 && (
                <span className="inline-flex items-center justify-center w-4 h-4 bg-primary text-white text-xs font-medium rounded-full">
                  {request?.unreadCount}
                </span>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default RequestsList;

