"use client";

import React, { useState } from "react";
import CustomText from "@/commonUI/Text";
import { FiEye } from "react-icons/fi";
import CustomButton from "@/commonUI/Button";
import DataGrid from "@/components/commonGrid/DataGrid";
import { RxEyeOpen } from "react-icons/rx";
import { BiMessage } from "react-icons/bi";
import { useRouter } from "next/navigation";
import { formatMessageTime } from "@/utils/helpers";
const RecentMessages: any = () => {
  const [refreshKey, setRefreshKey] = useState<any>(0);

  const headerList = [
    {
      name: "Type",
      fieldName: "type",
      sorting: false,
      filter: true,
      show: true,
      width: "auto",
    },
    {
      name: "Item Name",
      fieldName: "itemName",
      sorting: false,
      filter: true,
      show: true,
      width: "auto",
    },
    {
      name: "Contributor Name",
      fieldName: "contributorName",
      sorting: false,
      filter: true,
      show: true,
      width: "auto",
    },
    {
      name: "Category",
      fieldName: "category",
      sorting: false,
      filter: true,
      show: true,
      width: "auto",
    },
    {
      name: "Unread Messages",
      fieldName: "unreadMsgCount",
      sorting: false,
      filter: true,
      show: true,
      width: "auto",
    },
    {
      name: "Last Message Time",
      fieldName: "lastMessageTime",
      formatter: (data: any) => (
            <span>{data.lastMessageTime ? formatMessageTime(data.lastMessageTime) : "--"}</span>
          ),
      sorting: false,
      filter: true,
      show: true,
      width: "auto",
    },
  ];
 
  const router = useRouter();
  let actionButtons = [
   {
         icon: <BiMessage />,
         title: "Message",
         tooltip: "message",
         show: true,
       },
  ];
   const handleActionClick = async (e: string, data: any) => {
    if (e == "Message") {
      router.push(`/message`);
    }
   }

  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-4">
      <div className="flex justify-between items-center">
        <div className="">
          <CustomText className="text-lg font-medium text-secondary">
            Recent Messages
          </CustomText>
        </div>
        <div className="flex items-center gap-3">
          <CustomButton onClick={()=> router.push('/message')} className="btn-sm bg-white! text-primary! border! border-accent!">
            View All
          </CustomButton>
        </div>
      </div>
      <div className="">
        <DataGrid
          headerList={headerList}
          apiEndPoint="/dashboard/getAllRecentMessages" // Replace with your actual endpoint
          actionButtons={actionButtons}
          clickOnAction={handleActionClick}
          refreshKey={refreshKey}
          // checkbox={false}
          showAddButton={false}
          showFilters={false}
          showClearFilter={false}
          height="md:h-[150px]"
          showExport={false}
          showPagination={false}
          // pageName="Recent Donations"
        />
      </div>
    </div>
  );
};

export default RecentMessages;
