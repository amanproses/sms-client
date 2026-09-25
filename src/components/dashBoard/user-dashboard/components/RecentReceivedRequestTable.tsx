"use client";

import React, { useEffect, useState } from "react";
import CustomText from "@/commonUI/Text";
import { FiEye, FiTrash2 } from "react-icons/fi";
import DataGrid from "@/components/commonGrid/DataGrid";
import CustomButton from "@/commonUI/Button";
import { handleServerError } from "@/utils/helpers";
import api from "@/utils/api";
import { RxEyeOpen } from "react-icons/rx";
import { useRouter } from "next/navigation";
import { dataTool } from "echarts";

const RecentReceivedRequestTable: any = () => {
  const [refreshKey, setRefreshKey] = useState<any>(0);

  const [totalCount, setTotalCount] = useState<any>(0);
  const router = useRouter();
  useEffect(() => {
    const fetchRecentRequests = async () => {
      try {
        const response = await api.get("/request/getTotalReqquestByUserItems");
        setTotalCount(response.data.data || 0);
      } catch (error) {
        handleServerError(error);
      }
    };
    fetchRecentRequests();
  }, []);

  const headerList = [
    // {
    //   name: "Request ID",
    //   fieldName: "requestId",
    //   sorting: false,
    //   filter: true,
    //   show: true,
    //   width: "auto",
    // },
    {
      name: "Item Name",
      fieldName: "itemName",
      sorting: false,
      filter: true,
      show: true,
      width: "auto",
      formatter: (data: any) => {
        return (
          <span className={`line-clamp-1 tooltip`} title={data?.itemName}>
            {data?.itemName || "--"}
          </span>
        );
      },
    },
    {
      name: "Condition",
      fieldName: "condition",
      sorting: false,
      filter: true,
      show: true,
      width: "auto",
    },
    {
      name: "No. of Requests",
      fieldName: "Requests",
      sorting: false,
      filter: true,
      show: true,
      width: "auto",
      formatter: (data: any) => {
        return <span>{data?.Requests?.length || "--"}</span>;
      },
    },
    {
      name: "Item Status",
      fieldName: "itemStatus",
      sorting: false,
      filter: true,
      show: true,
      width: "auto",
    },
  ];

  const handleRowClick = (data: any) => {
    router.push(`/requests/request-received?openIndividualGrid=${data.id}`);
  };
  const handleActionClick = (a: any, data: any) => {
    router.push(`/requests/request-received?openIndividualGrid=${data.id}`);
  };
  let actionButtons = [
    {
      icon: <RxEyeOpen />,
      title: "View",
      tooltip: "view",
      show: true,
    },
  ];

  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-4">
      <div className="flex justify-between items-center gap-3">
        <div className="flex-1 sm:flex justify-between items-center">
          <CustomText className="text-lg font-medium text-secondary">
            Recent Received Requests
          </CustomText>
          <CustomText className="text-gray-500 text-sm">
            Total Number :{" "}
            <span className="font-semibold text-black">{totalCount}</span>
          </CustomText>
        </div>
        <div className="flex items-center gap-3">
          <CustomButton
            onClick={() => router.push("/requests/request-received")}
            className="btn-sm bg-white! text-primary! border! border-accent!"
          >
            View All
          </CustomButton>
        </div>
      </div>
      <div className="">
        <DataGrid
          headerList={headerList}
          apiEndPoint="/request/getTopThreeReceivedItemRequest"
          actionButtons={actionButtons}
          clickOnAction={handleActionClick}
          refreshKey={refreshKey}
          // checkbox={false}
          showAddButton={false}
          showFilters={false}
          showClearFilter={false}
          height="md:h-[200px]"
          showExport={false}
          showPagination={false}
          onRowClick={handleRowClick}
        />
      </div>
    </div>
  );
};

export default RecentReceivedRequestTable;
