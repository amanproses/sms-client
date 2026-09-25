"use client";

import CustomText from "@/commonUI/Text";
import DataGrid from "@/components/commonGrid/DataGrid";
import { formatDate } from "@/utils/helpers";
import React, { useState } from "react";
import { FiCheck, FiEye, FiX } from "react-icons/fi";

function TicketGrid() {
  const [localRefreshKey, setLocalRefreshKey] = useState();

  // Define headers for pending KYC
  const kycHeader = [
    {
      name: "Ticket ID",
      fieldName: "ticketId",
      sorting: true,
      filter: false,
      show: true,
      width: "auto",
    },
    {
      name: "Ticket Subject",
      fieldName: "subject",
      sorting: true,
      filter: false,
      show: true,
      width: "auto",
      formatter: (data: any) => <span>{data.subject}</span>,
    },
    {
      name: "Submitted",
      fieldName: "createdAt",
      formatter: (data: any) => (
        <span>
          {data.createdAt ? formatDate(data.createdAt, "d-m-y") : ""}
        </span>
      ),
      sortable: true,
      filterable: true,
      width: 120,
      render: (value: string) => {
        return new Date(value).toLocaleDateString();
      },
    },
  ];

  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-4">
      <div className="flex items-center justify-between mb-0">
        <CustomText className="text-lg font-semibold text-secondary">
          Tickets
        </CustomText>
      </div>

      <div>
        {/* <DataGrid
          headerList={kycHeader}
          apiEndPoint="/dashboard/latestusers" // Replace with your actual endpoint
          actionButtons={[]}
          refreshKey={localRefreshKey}
          // checkbox={false}
          showAddButton={false}
          showFilters={false}
          showClearFilter={false}
          height="h-[280px]"
          showExport={false}
          showPagination={false}
          // pageName="Pending KYC"
          // permission={{ add: false, edit: true, delete: false, view: true }}
        /> */}
        <CustomText className="mt-4 text-center font-semibold text-lg">Coming Soon...</CustomText>
      </div>
    </div>
  );
}

export default TicketGrid;
