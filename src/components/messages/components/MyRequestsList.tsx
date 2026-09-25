"use client";

import CustomText from "@/commonUI/Text";
import { useChatContext } from "@/context/chatContext";
import { getLsUser } from "@/services/localStorageService";
import { NODE_API_URL } from "@/utils/constants";
import { format, isToday, isYesterday } from "date-fns";
import React, { useEffect, useMemo, useState } from "react";

const MyRequestsList = ({
  setShowActiveTab,
  requests,
  onSelectRequest,
  selectedRequest,
  selectedContribution,
  setSelectedRequest,
  activeTab,
}: any) => {
  const { requesterCount, setRequesterCount, currentRoomId } = useChatContext();

  const [apiReqData, setApiReqData] = useState<any>();
  const user = getLsUser()?.user;

  useEffect(() => {
    setApiReqData(requests);

  }, [requests]);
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
  useEffect(() => {
    if (!apiReqData) return
    const requestsWithUnreadCounttest = apiReqData?.map((request: any) => {
      // Construct roomId based on activeTab (same logic as ChatArea)
      let roomId: string;
      if (activeTab === "myRequests") {
        roomId = `${user?.id}${request?.id}${request.userID}`;
      } else {
        roomId = `${request.id}${selectedContribution?.id}${user?.id}`;
      }
      // Get unread count from chatRooms (socket messages)
      // Add API unread count + socket unread count
      const apiUnreadCount = request?.unreadCount || 0;
      const socketUnreadCount = requesterCount ? requesterCount[request.id]?.unreadCount : 0;
      // console.log("socketUnreadCount", socketUnreadCount, request, requesterCount);
      const unreadCount = apiUnreadCount + socketUnreadCount;

      const lastMessage = requesterCount && requesterCount.itemID == request.id ? requesterCount.lastMessage : request.lastMessage;
      const finalData = {
        ...request,
        unreadCount: currentRoomId == roomId ? 0 : requesterCount.itemID == request.id ? apiUnreadCount + 1 : apiUnreadCount,
      }
      if (lastMessage) {
        finalData.lastMessage = lastMessage;
      }
      return finalData;
    });
    setApiReqData(requestsWithUnreadCounttest);
  }, [requests, requesterCount]);
  useEffect(() => {
    if (selectedRequest) {

      setCount();
    }
  }, [selectedRequest]);
  const setCount = () => {

    // setRequesterCount({});
    // when i click on request then unread count should be 0
    apiReqData?.forEach((request: any) => {
      if (request?.id == selectedRequest?.id) {
        request.unreadCount = 0;
      }
    });
    if (apiReqData)
      setApiReqData([...apiReqData]);

  }

  return (
    <div className="space-y-1 overflow-y-auto">
      {apiReqData?.map((request: any) => (
        <div
          key={request.id}
          className={`flex items-center gap-3 py-3 px-4 hover:bg-primary/10 cursor-pointer ${selectedRequest?.id === request.id ? "!bg-blue-100" : ""
            }`}
          // onClick={() => { onSelectRequest(request), setShowActiveTab(true), selectedContribution(null), setSelectedRequest(request) }}
          onClick={() => { onSelectRequest(request)}}
        >
          <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
            <img
              src={`${NODE_API_URL}/static/itemImage/${request.itemImage}`}
              alt={request.itemName}
              className="w-full h-full object-cover rounded-full"
            />
          </div>
          <div className="flex-1">
            <CustomText className="font-medium">{request.itemName}</CustomText>
            <CustomText className="text-sm">{request?.User?.name}</CustomText>
            {/* <CustomText className="text-sm">{request.lastMessage?.body.length > 20 ? request.lastMessage?.body.slice(0, 20) + "..." : request.lastMessage?.body}</CustomText> */}

          </div>
          <div>
            <div className="text-xs text-gray-400">
              {formatMessageTime(request.lastMessage?.createdAt)}
            </div>
            <div className="text-right">
              {request?.unreadCount > 0 && (
                <span className="inline-flex items-center justify-center w-5 h-5 bg-blue-100 text-blue-600 text-xs font-medium rounded-full">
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

export default MyRequestsList;
