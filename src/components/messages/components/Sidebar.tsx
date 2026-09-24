"use client";

import React, { useState } from "react";
import { FiSearch } from "react-icons/fi";
import ContributionItems from "./ContributionsItems";
import RequestsList from "./RequestsList";
import MyRequestsList from "./MyRequestsList";
import CustomRadio from "../../../commonUI/Radio";

const Sidebar = ({
  onSelectContribution,
  activeTab,
  setActiveTab,
  showActiveTab,
  setShowActiveTab,
  contributionLists,
  selectedContribution,
  onSelectRequest,
  selectedRequest,
  requestedItemList,
  setSelectedContribution,
  setSelectedRequest,
  setItemUserList,
}: any) => {
  const [searchTerm, setSearchTerm] = useState("");

  const getFilteredContributionData = () => {
    return contributionLists.filter((item: any) => {
      const name = item?.itemName || "";
      const org = item?.organization || "";
      return (
        name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        org.toLowerCase().includes(searchTerm.toLowerCase())
      );
    });
  };

  const getFilteredRequestedItemData = () => {
    return requestedItemList.filter((item: any) => {
      const name = item?.itemName || "";
      const org = item?.organization || "";
      return (
        name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        org.toLowerCase().includes(searchTerm.toLowerCase())
      );
    });
  };

  const filteredContributionList = getFilteredContributionData();
  const filteredRequestedItemList = getFilteredRequestedItemData();

  return (
    <div className="w-80 border border-gray-200 flex flex-col bg-white rounded-xl">
      {/* Tabs */}
      <div className="flex gap-4 p-4 border-b border-gray-200 ">
        <CustomRadio
          name="tabSelection"
          value="myContributions"
          checked={activeTab === "myContributions"}
          onChange={() => {
            setActiveTab("myContributions"),
              setSelectedContribution(contributionLists[0]),
              setSelectedRequest(null),
              setItemUserList([]);
          }}
          label="My Contributions"
          labelColor={
            activeTab === "myContributions"
              ? "text-secondary font-semibold"
              : "text-textPrimary"
          }
          className={`radio-xs ${
            activeTab === "myContributions"
              ? "radio-secondary! text-secondary! "
              : "text-textPrimary"
          }`}
        />
        <CustomRadio
          name="tabSelection"
          value="myRequests"
          checked={activeTab === "myRequests"}
          onChange={() => {
            setActiveTab("myRequests"),
              setSelectedRequest(null),
              setSelectedContribution(requestedItemList[0]),
              setItemUserList([]);
          }}
          label="My Requests"
          labelColor={
            activeTab === "myRequests"
              ? "text-secondary font-medium"
              : "text-textPrimary"
          }
          className={`radio-xs ${
            activeTab === "myRequests"
              ? "radio-secondary! text-secondary! "
              : "text-textPrimary"
          }`}
        />
      </div>

      {/* Search */}
      <div className="p-4 border-gray-200">
        <div className="relative bg-gray-100">
          <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-1 outline-stroke-color"
          />
        </div>
      </div>

      {/* Content List */}
      <div className="flex-1 overflow-y-auto">
        <div className="flex-1 overflow-y-auto">
          {activeTab === "myContributions" ? (
            <div className="py-0">
              <ContributionItems
                setShowActiveTab={setShowActiveTab}
                onSelectContribution={onSelectContribution}
                contributionLists={filteredContributionList}
                selectedContribution={selectedContribution}
                setSelectedRequest={setSelectedRequest}
              />
            </div>
          ) : (
            <div className="py-0">
              <MyRequestsList
              setSelectedRequest={setSelectedRequest}
                setShowActiveTab={setShowActiveTab}
                requests={filteredRequestedItemList}
                onSelectRequest={onSelectRequest}
                selectedRequest={selectedRequest}
                selectedContribution={selectedContribution}
                activeTab={activeTab}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
