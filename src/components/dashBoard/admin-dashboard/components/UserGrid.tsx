"use client";

import React, { useEffect, useState } from "react";
import DataGrid from "@/components/commonGrid/DataGrid";
import CustomText from "@/commonUI/Text";
import { FiEye, FiCheck, FiX } from "react-icons/fi";
import CustomButton from "@/commonUI/Button";
import { useRouter } from "next/navigation";
import { formatDate } from "@/utils/helpers";
import api from "@/utils/api";

const UserGrid = () => {
  const router = useRouter();
  const [refreshKey, setRefreshKey] = useState<any>(0);
  const [totalCount, setTotalCount] = useState<any>(0);
  // Define headers for pending KYC

  const userHeader = [
    {
      name: "Organization/Individual Name",
      fieldName: "name",
      sorting: false,
      filter: false,
      show: true,
      width: "auto",
    },
    {
      name: "Type",
      fieldName: "userType",
      formatter: (data: any) => (
        <div className="flex items-center gap-2">
          <span>{data.userType}</span>
        </div>
      ),
      sorting: false,
      filter: false,
      show: true,
      width: "auto",
    },
    {
      name: "Submitted",
      fieldName: "createdAt",
      formatter: (data: any) => (
        <span>{data.createdAt ? formatDate(data.createdAt , "d-m-y") : ""}</span>
      ),
      sorting: false,
      filter: false,
      show: true,
      width: "auto",
    },
  ];

  useEffect(() => {
    const fetchRecentRequests = async () => {
      const response = await api.get("/dashboard/getAllUserdCount");
      setTotalCount(response.data.data);
    };
    fetchRecentRequests();
  }, []);

  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-4">
      <div className="flex justify-between items-center gap-3">
        <div className="flex-1 sm:flex justify-between items-center">
          <CustomText className="text-lg font-medium text-secondary">
            Users
          </CustomText>
          <CustomText className="text-gray-500 text-sm">
            Total Number:&nbsp;
            <span className="font-semibold text-black">{totalCount}</span>
          </CustomText>
        </div>
        <div className="flex items-center gap-3">
          <CustomButton
            onClick={() => router.push("/user-management/user")}
            className="btn-sm bg-white! text-primary! border! border-accent!"
          >
            View All
          </CustomButton>
        </div>
      </div>

      <div>
        <DataGrid
          headerList={userHeader}
          apiEndPoint="/dashboard/latestusers" // Replace with your actual endpoint
          actionButtons={[]}
          refreshKey={refreshKey}
          // checkbox={false}
          showAddButton={false}
          showFilters={false}
          showClearFilter={false}
          height="h-[270px]"
          showExport={false}
          showPagination={false}
          // pageName="Pending KYC"
          // permission={{ add: false, edit: true, delete: false, view: true }}
        />
      </div>
    </div>
  );
};

export default UserGrid;
