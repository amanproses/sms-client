"use client";

import React, { useRef, useState } from "react";
import DataGrid from "../commonGrid/DataGrid";
import { RxEyeOpen } from "react-icons/rx";
import { RiDeleteBinLine, RiEdit2Line } from "react-icons/ri";
import {
  formatDate,
  getDealColor,
  getItemStatusColor,
  handleServerError,
} from "@/utils/helpers";
import { BiMessage } from "react-icons/bi";
import RequestContributionDetailModal from "../requests-received-list/components/RequestContributionDetailModal";
import { NODE_API_URL } from "@/utils/constants";

const RequestManagement = (props: any) => {
  const [refreshKey, setRefreshKey] = useState(0);
  const [showModal, setShowModal] = useState(false);
  const [modalData, setModalData] = useState(null);
  const [isView, setIsView] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const showViewDetailModalRef = useRef<HTMLDivElement>(null);

  const requestHeader = [
    {
      name: "",
      fieldName: "",
      formatter: (data: any) => {
        let findImage = data?.Item?.ItemImages?.find(
          (img: any) => img.isThumbnail === true
        );
        return (
          <div className="avatar">
            {" "}
            <div className="mask mask-squircle h-12 w-12">
              {" "}
              <img
                src={`${NODE_API_URL}/static/itemImage/${findImage.itemImage}`}
                alt="Avatar Tailwind CSS Component"
              />{" "}
            </div>{" "}
          </div>
        );
      },
      sorting: false,
      filter: false,
      show: true,
      width: "auto",
    },
    {
      name: "Request ID",
      fieldName: "requestId",
      sorting: true,
      filter: true,
      show: true,
      width: "auto",
    },
    {
      name: "Item Name",
      fieldName: "Item.itemName",
      sorting: true,
      filter: true,
      show: true,
      width: "auto",
      tooltip: true,
      // formatter: (data: any) => (
      //   <span className="break-all tooltip line-clamp-1" title={data.Item?.itemName || "--"}>
      //     {data.Item?.itemName || "--"}
      //   </span>
      // ),
    },

    {
      name: "Contributor",
      fieldName: "Donor.name",
      sorting: true,
      filter: true,
      show: true,
      width: "auto",
      // formatter: (data: any) => (
      //   <span
      //     className="text-nowrap hover:tooltip "
      //     title={`Country: ${data.Donor?.City?.state?.country?.countryName || 'N/A'}\nMobile: ${data.Donor?.mobile || 'N/A'}`}
      //   >
      //     {data.Donor?.name || "--"}
      //   </span>
      // ),
      // tooltip: (data: any) => `Country: ${data.Donor?.City?.state?.country?.countryName || 'N/A'}\nMobile: ${data.Donor?.mobile || 'N/A'}`,
    },
    {
      name: "Contributor Email",
      fieldName: "Donor.email",
      sorting: true,
      filter: true,
      show: true,
      width: "auto",
    },
    {
      name: "Contributor Country",
      fieldName: "Donor.City.state.country.countryName",
      sorting: true,
      filter: true,
      show: true,
      width: "auto",
    },
    // {
    //   name :  "Expiry Date",
    //   fieldName: "expiryDate",
    //   sorting: true,
    //   filter: true,
    //   show: true,
    //   width: "auto",
    //   formatter: (data: any) => (
    //     <span>{data.expiryDate ? formatDate(data.expiryDate , "d-m-y") : "--"}</span>
    //   ),
    // },
    {
      name: "Recipient",
      fieldName: "Recipient.name",
      sorting: true,
      filter: true,
      show: true,
      width: "auto",
    },
    {
      name: "Recipient Email",
      fieldName: "Recipient.email",
      sorting: true,
      filter: true,
      show: true,
      width: "auto",
    },
    {
      name: "Recipient Country",
      fieldName: "Recipient.City.state.country.countryName",
      sorting: true,
      filter: true,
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
      type: "date",
      sorting: true,
      filter: false,
      show: true,
    },
    {
      name: "Item Status",
      fieldName: "Item.itemStatus",
      sorting: true,
      filter: true,
      show: true,
      bindName: "value",
      bindValue: "id",
      width: "auto",
      formatter: (data: any) => {
        return (
          <span
            className={` py-1  text-sm font-medium text-nowrap ${getItemStatusColor(
              data.Item?.itemStatus
            )}`}
          >
            {data.Item?.itemStatus || "--"}
          </span>
        );
      },
      dropdownList: [
        { id: "Available", value: "Available" },
        { id: "Reserved", value: "Reserved" },
        { id: "Claimed", value: "Claimed" },
        { id: "Expired", value: "Expired" },
      ],
    },
    {
      name: "Deal Status",
      fieldName: "status",
      sorting: true,
      filter: true,
      show: true,
      width: "auto",
      bindName: "value",
      bindValue: "id",
      formatter: (data: any) => {
        return (
          <span
            className={`px-2 py-1 border  rounded-lg text-sm text-nowrap ${getDealColor(
              data.status
            )}`}
          >
            {data.status || "--"}
          </span>
        );
      },
      dropdownList: [
        { id: "Accepted", value: "Accepted" },
        { id: "Requested", value: "Requested" },
        { id: "Cancelled", value: "Cancelled" },
        { id: "Declined", value: "Declined" },
        { id: "Expired", value: "Expired" },
        { id: "Claimed", value: "Claimed" },
        { id: "Reserved", value: "Reserved" },
        { id: "Available", value: "Available" },
      ],
    },
  ];
  const endPoint = "/request/requestManagement";
  const actionButtons = [
    {
      icon: <RxEyeOpen />,
      title: "View",
      tooltip: "view",
      show: true,
    },
    // {
    //   icon: <RiEdit2Line />,
    //   title: "Edit",
    //   tooltip: "edit",
    //   show: true,
    // },
    // {
    //   icon: <BiMessage />,
    //   title: "Message",
    //   tooltip: "message",
    //   show: true,
    // },
    // {
    //   icon: <RiDeleteBinLine />,
    //   title: "Delete",
    //   tooltip: "delete",
    //   show: (row: any) =>
    //     row.status !== "Claimed" && row.status !== "Accepted",
    // },
  ];

  const showModalOpen = () => {
    setShowModal(true);
  };

  const showModalClose = () => {
    setShowModal(false);
  };

  const handleCloseModal = () => {
    showModalClose();
    setModalData(null);
    setIsView(false);
    setIsEdit(false);
  };
  const handleRowClick = (data: any) => {
    setModalData(data);
    setIsView(true);
    showModalOpen();
  };

  const clickOnAction = async (e: string, data: any) => {
    if (e === "View") {
      handleRowClick(data);
    }
  };

  return (
    <div className="mt-6">
      <DataGrid
        refreshKey={refreshKey}
        headerList={requestHeader}
        actionButtons={actionButtons}
        clickOnAction={clickOnAction}
        // pageName={"Request Management"}
        permission={props.permission}
        apiEndPoint={endPoint}
        showAddButton={false}
        onRowClick={handleRowClick}
         showStatusInfoBtn={true}
      />

      {showModal && (
        <div
          id="my_modal"
          className="modal modal-open"
          ref={showViewDetailModalRef}
        >
          <div className="modal-box w-full max-w-6xl">
            <RequestContributionDetailModal
              onClose={handleCloseModal}
              equipment={modalData}
              //   modalName={"Request Management"}
              isRequest={true}
              isView={isView}
              isEdit={isEdit}
              setRefreshKey={setRefreshKey}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default RequestManagement;
