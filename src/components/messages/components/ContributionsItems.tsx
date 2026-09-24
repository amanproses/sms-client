"use client";

import CustomText from "@/commonUI/Text";
import { NODE_API_URL } from "@/utils/constants";
import React from "react";


const ContributionItems: any = ({
  setShowActiveTab,
  onSelectContribution,
  contributionLists,
  selectedContribution,
  setSelectedRequest,
}: any) => {
  return (
    <div className="space-y-0">
      {contributionLists.map((item: any) => (
        <div
          key={item.id}
          className={`flex items-center gap-3 p-3 hover:bg-gray-100 border-b border-gray-200 cursor-pointer ${
            selectedContribution?.id === item.id
              ? "bg-blue-100 !text-white hover:bg-blue-100 hover:text-white"
              : ""
          }`}
          onClick={() => {
            onSelectContribution(item), setSelectedRequest(null); setShowActiveTab(true);
          }}
        >
          <div className="w-10 h-10  bg-gray-200 rounded-full flex items-center justify-center object-cover">
            <img
              src={`${NODE_API_URL}/static/itemImage/${item.itemImage}`}
              alt={item.itemName}
              className="w-full h-full object-cover rounded-full"
            />
          </div>
          <div className="flex-1">
            <CustomText className="font-medium text-gray-900 line-clamp-1 " title={item.itemName}>
              {item.itemName}
            </CustomText>
            {/* <CustomText className="text-sm text-secondary-content">
              {item.organization || "WaveRider Federation"}
            </CustomText> */}
          </div>
          <div className="text-right">
            <span className="inline-flex items-center justify-center w-6 h-6 bg-primary/20 text-primary text-xs font-medium rounded-full">
              {item.userCount}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ContributionItems;
