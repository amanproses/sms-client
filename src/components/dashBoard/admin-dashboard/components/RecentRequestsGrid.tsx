"use client";

import React, { useEffect, useState } from "react";
import DataGrid from "@/components/commonGrid/DataGrid";
import CustomText from "@/commonUI/Text";
import { FiEye, FiEdit } from "react-icons/fi";
import { formatDate, handleServerError } from "@/utils/helpers";
import CustomButton from "@/commonUI/Button";
import { useRouter } from "next/navigation";
import api from "@/utils/api";

const RecentRequestsGrid = () => {
  const router = useRouter();
  const [totalCount, setTotalCount] = useState<any>(0);

  // Define headers for recent donations
  const donationsHeader = [
    {
      name: "Request ID",
      fieldName: "requestId",
      sorting: false,
      filter: false,
      show: true,
      width: "auto",
    },
    {
      name: "Item Name",
      fieldName: "Item.itemName",
      sorting: false,
      filter: false,
      show: true,
      width: "auto",
    },
    {
      name: "Request Date",
      fieldName: "createdAt",
      formatter: (data: any) => (
        <span>
          {data.createdAt ? formatDate(data.createdAt, "d-m-y") : "d-m-y"}
        </span>
      ),
      sorting: false,
      filter: false,
      show: true,
      width: "auto",
    },
  ];

  useEffect(() => {
    const fetchRecentRequests = async () => {
      const response = await api.get("/dashboard/getAllRequestCount");
      setTotalCount(response.data.data);
    };
    fetchRecentRequests();
  }, []);

  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-4">
      <div className="flex justify-between items-center gap-3">
        <div className="flex-1 sm:flex justify-between items-center">
          <CustomText className="text-lg font-medium text-secondary">
            Recent Requests
          </CustomText>
          <CustomText className="text-gray-500 text-sm">
            Total Number:&nbsp;
            <span className="font-semibold text-black">{totalCount}</span>
          </CustomText>
        </div>
        <div className="flex items-center gap-3">
          <CustomButton
            onClick={() => router.push("/request-management")}
            className="btn-sm bg-white! text-primary! border! border-accent!"
          >
            View All
          </CustomButton>
        </div>
      </div>

      <div>
        <DataGrid
          headerList={donationsHeader}
          apiEndPoint="/dashboard/getAllRecentRequest" // Replace with your actual endpoint
          actionButtons={[]}
          // clickOnAction={clickOnAction}
          // checkbox={false}
          showAddButton={false}
          showFilters={false}
          showClearFilter={false}
          height="h-[270px]"
          showExport={false}
          showPagination={false}
          // showActionButtons={false}
          // pageName="Recent Donations"
          // permission={{ add: false, edit: true, delete: false, view: true }}
        />
      </div>
    </div>
  );
};

export default RecentRequestsGrid;
