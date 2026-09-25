"use client";

import React, { useEffect, useState } from "react";
import { FiSearch } from "react-icons/fi";
import Sidebar from "./components/Sidebar";
import RequestsList from "./components/RequestsList";
import ChatArea from "./components/ChatArea";
import CustomText from "@/commonUI/Text";
import { ChatProvider } from "@/context/chatContext";
import { handleServerError } from "@/utils/helpers";
import api from "@/utils/api";
import { getLsUser } from "@/services/localStorageService";
import SocketService from "@/services/socketService";
import { FaArrowLeftLong } from "react-icons/fa6";
import { NODE_API_URL } from "@/utils/constants";

function Messages() {
  const user = getLsUser()?.user;

  const [selectedContribution, setSelectedContribution] = useState<any>(null);
  const [selectedRequest, setSelectedRequest] = useState<any>(null);
  const [activeTab, setActiveTab] = useState("myContributions");
  const [showActiveTab, setShowActiveTab] = useState(false);
  const [requestersForItem, setRequestersForItem] = useState<any[]>([]);
  const [contributionList, setContributionList] = useState<any[]>([]);
  const [itemUserList, setItemUserList] = useState<any>([]);
  const [requestedItemList, setRequestedItemList] = useState<any>([]);
  const [searchUserName, setSearchUserName] = useState("");
  const [socketService] = useState(() => SocketService.getInstance());

  useEffect(() => {
    getMyContributionList();
    getMyRequestItemList();
    check();
  }, []);
  const check = () => {
    socketService.checkUserOnline(user.id.toString());
  };

  const getMyContributionList = async () => {
    try {
      const apiRes = await api.get("/message/getMyContributionsItemForMessage");
      const result = apiRes?.data?.data;
      if (result) {
        setContributionList(result);
      }
    } catch (error) {
      handleServerError(error);
    }
  };

  const getMyRequestItemList = async () => {
    try {
      const apiRes = await api.get("/message/getMyRequestsItemForMessage");
      const result = apiRes?.data?.data;

      if (result) {
        setRequestedItemList(result);
        setSelectedContribution(result[0]);
        // setSelectedRequest(result[0]);
      }
    } catch (error) {
      handleServerError(error);
    }
  };

  const handleSelectContribution = async (contribution: any) => {
    try {
      setSelectedContribution(contribution);

      const apiRes = await api.get(
        `/message/getUserByItemForMessage/${contribution.id}`
      );
      const result = apiRes?.data?.data;
      if (result) {
        setItemUserList(result);
      }

      // else {
      //   setSelectedRequest(contribution[0]);
      // }
    } catch (error) {
      handleServerError(error);
    }
  };

  const handleSelectRequest = async (requestList: any) => {
    setSelectedRequest(requestList);
    if (activeTab === "myRequests") {
      setSelectedContribution(requestList);
    }
  };

  const getFilteredUserData = () => {
    return itemUserList.filter((item: any) => {
      const name = item?.name || "";
      return name.toLowerCase().includes(searchUserName.toLowerCase());
    });
  };

  const filteredUserList = getFilteredUserData();


  return (
    <ChatProvider>
      <div className="h-[calc(100vh-120px)] mt-4 border-stroke-color border-0 rounded-lg shadow-none overflow-hidden flex gap-2">
        {/* Middle Section */}
        {showActiveTab ? (
          <div className="w-80 border border-gray-200 px-0 flex flex-col bg-white rounded-xl">
            {/* Header */}
            <div className="border-gray-200">
              <div className="flex gap-4 items-center p-4 border-b border-gray-200">
                <div
                  className="cursor-pointer"
                  onClick={() => {
                    setShowActiveTab(false), setSelectedContribution(null), setSelectedRequest(null);
                  }}
                >
                  <FaArrowLeftLong className="text-secondary cursor-pointer" />
                </div>
                <CustomText className="font-medium text-secondary">
                  {activeTab === "myContributions"
                    ? "My Contributions"
                    : "My Requests"}
                </CustomText>
              </div>
              {activeTab === "myContributions" && (
                <>
                  <div>
                    <div className="flex gap-4 items-center p-4">
                      <div className="w-10 h-10 min-w-10  bg-gray-200 rounded-full flex items-center justify-center object-cover">
                        <img
                          src={`${NODE_API_URL}/static/itemImage/${selectedContribution?.itemImage}`}
                          alt={selectedContribution?.itemName}
                          className="w-full h-full object-cover rounded-full"
                        />
                      </div>
                      <div>
                        <CustomText className="font-semibold line-clamp-1" title={selectedContribution?.itemName}>
                          {selectedContribution?.itemName}
                        </CustomText>
                      </div>
                    </div>
                    <div className="mt-0 relative mx-4 bg-gray-100">
                      <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                      <input
                        type="text"
                        placeholder="Search"
                        value={searchUserName}
                        onChange={(e) => setSearchUserName(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-stroke-color"
                      />
                    </div>
                  </div>
                </>
              )}
            </div>

            {activeTab === "myContributions" ? (
              selectedContribution ? (
                <RequestsList
                  requests={filteredUserList || []}
                  onSelectRequest={handleSelectRequest}
                  selectedRequest={selectedRequest}
                  selectedContribution={selectedContribution}
                  activeTab={activeTab}
                />
              ) : (
                ""
              )
            ) : selectedRequest ? (
              <div className="space-y-1">
                <div
                  className={`flex items-center gap-3 py-3 px-4 rounded-xl bg-primary text-white cursor-pointer`}
                  onClick={() => handleSelectRequest(selectedRequest)}
                >
                  <div
                    className={`w-10 h-10 bg-white rounded-full flex items-center justify-center text-black font-medium text-sm`}
                  >
                    {selectedRequest.User?.name?.charAt(0)}
                  </div>
                  <div className="flex-1">
                    <CustomText className="font-medium">
                      {selectedRequest.User?.name}
                    </CustomText>
                  </div>
                </div>
              </div>
            ) : (
              ""
            )}
          </div>
        ) : (
          <Sidebar
            onSelectContribution={handleSelectContribution}
            selectedContribution={selectedContribution}
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            showActiveTab={showActiveTab}
            setShowActiveTab={setShowActiveTab}
            contributionLists={contributionList}
            onSelectRequest={handleSelectRequest}
            selectedRequest={selectedRequest}
            requestedItemList={requestedItemList}
            setSelectedContribution={setSelectedContribution}
            setSelectedRequest={setSelectedRequest}
            setItemUserList={setItemUserList}
          />
        )}

        {/* Right Section - Chat Area */}
        <ChatArea
          // selectedContact={
          //   activeTab === "myRequests"
          //     ? selectedRequest.User
          //     : selectedRequest.User
          // }
          selectedContact={selectedRequest}
          selectedContribution={selectedContribution}
          activeTab={activeTab}
        />
      </div>
    </ChatProvider>
  );
}

export default Messages;
