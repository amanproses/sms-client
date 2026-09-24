"use client";

import React, { useRef, useState } from "react";
import DataGrid from "../commonGrid/DataGrid";
import { NODE_API_URL, pageTypes } from "@/utils/constants";
import { RxEyeOpen } from "react-icons/rx";
import { RiDeleteBinLine, RiEdit2Line } from "react-icons/ri";
import {
  formatDate,
  getDealColor,
  getItemStatusColor,
  handleServerError,
  toastAlert,
} from "@/utils/helpers";
import { BiMessage } from "react-icons/bi";
import api from "@/utils/api";
import ContributionDetailModal from "../my-contribution/components/ContributionDetailModal";
import { useRouter } from "next/navigation";
import RequestContributionDetailModal from "../requests-received-list/components/RequestContributionDetailModal";

const reqSentHeader = [
  {
    name: "",
    fieldName: "",
    formatter: (data: any) => {
      let findImage = data?.Item?.ItemImages?.find((img: any) => img.isThumbnail === true);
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
  },
  {
    name: "Contributor",
    fieldName: "Donor.name",
    sorting: true,
    filter: true,
    show: true,
    width: "auto",
  },
  {
    name: "Request Date",
    fieldName: "createdAt",
    formatter: (data: any) => (
      <span>{data.createdAt ? formatDate(data.createdAt, "d-m-y") : "--"}</span>
    ),
    type: "date",
    sorting: true,
    filter: true,
    show: true,
    width: "auto",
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
          className={`py-1  text-sm font-medium text-nowrap ${getItemStatusColor(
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
    formatter: (data: any) => {
      return (
        <span
          className={`px-2 py-1   border rounded-lg text-sm   ${getDealColor(
            data.status
          )}`}
        >
          {data.status}
        </span>
      );
    },

    dropdownList: [
      { id: "Requested", value: "Requested" },
      { id: "Accepted", value: "Accepted" },
      { id: "Cancelled", value: "Cancelled" },
      { id: "Declined", value: "Declined" },
    ],

    bindName: "value",
    bindValue: "id",
  },
  // {
  //   name: "Status",
  //   fieldName: "status",
  //   width: "auto",
  //   // formatter: (data: any) => (
  //   //   <span>{data.isActive ? "Active" : "InActive"}</span>
  //   // ),
  //   // dropdownList: [
  //   //   { id: 1, value: "Active" },
  //   //   { id: 0, value: "InActive" },
  //   // ],
  //   // dataClass: (record: any) =>
  //   //   record?.isActive ? "activeClass" : "inActiveClass",
  //   bindName: "value",
  //   bindValue: "id",
  //   filter: true,
  //   show: true,
  // },
];

function RequestsSentLists(props: any) {
  const [pageType, setpageType] = useState<pageTypes>("list");

  const [isView, setIsView] = useState<boolean>(false);
  const [isEdit, setIsEdit] = useState<boolean>(false);
  const [refreshKey, setRefreshKey] = useState<any>(0);
  const [showModal, setShowModal] = useState(false);
  const showViewDetailModalRef = useRef<HTMLDivElement>(null);
  const [modalData, setModalData] = useState<any>(null);

  const [selectedEquipment, setSelectedEquipment] = useState<any>(null);

  const showModalOpen = () => setShowModal(true);
  const showModalClose = () => setShowModal(false);

  const endPoint = `/request/getAllSentRequest`;

  const handleCloseModal = () => {
    showModalClose();
    setSelectedEquipment(null);
    // getMyContributionList();
  };
  const router = useRouter();
  let actionButtons: any = [
    {
      icon: <RxEyeOpen />,
      title: "View",
      tooltip: "view",
      show: props?.permission?.view,
      // show: true,
    },
    {
      icon: <RiEdit2Line />,
      title: "Edit",
      tooltip: "edit",
      show: props?.permission?.edit,
      // show: true,
    },

    {
      icon: <BiMessage />,
      title: "Message",
      tooltip: "message",
      show: true,
    },

    {
      icon: <RiDeleteBinLine />,
      title: "Delete",
      tooltip: "delete",
      // show: props?.permission?.delete,
      show: (row: any) =>
        props?.permission?.delete &&
        row.status !== "Claimed" &&
        row.status !== "Accepted",
      // show: true,
    },
  ];

  // toggleform
  const toggleForm = (
    formType: pageTypes = pageType == "list" ? "add" : "list"
  ) => {
    if (formType === "list") {
      setModalData("");
      setIsView(false);
      setIsEdit(false);
    }
    if (formType === "view") {
      setIsView(true);
      setIsEdit(false);
    }
    if (formType === "edit") {
      setIsView(false);
      setIsEdit(true);
    }
    setpageType(formType);
  };

  const clickOnAction = async (e: string, data: any) => {
    if (e == "View") {
      setIsView(true);
      setModalData(data);
      toggleForm("view");
      showModalOpen();
    }

    if (e == "Edit") {
      setIsEdit(true);
      setIsView(false);
      setModalData(data);
      toggleForm("edit");
      showModalOpen();
    }
    if (e == "Message") {
      router.push(`/message`);
    }

    if (e == "Delete") {
      try {
        if (data.id) {
          const apiRes = await api.delete(`/request/deleteRequest/${data.id}`);
          const result = apiRes?.data;
          if (result) {
            setRefreshKey((prev: any) => prev + 1);
            toastAlert("success", "Delete successfullly.");
          }
        }
      } catch (error: any) {
        handleServerError(error);
      }
    }
  };

  return (
    <div>
      <DataGrid
        refreshKey={refreshKey}
        headerList={reqSentHeader}
        apiEndPoint={endPoint}
        actionButtons={actionButtons}
        clickOnAction={clickOnAction}
        toggleForm={toggleForm}
        pageName={"Request Sent"}
        permission={props.permission}
        showStatusInfoBtn={true}
        // tableDataList={mockRoleData}
        // showColumn={true}
      />

      {showModal && (
        <div
          id="my_modal"
          className="modal modal-open "
          ref={showViewDetailModalRef}
        >
          <div className="modal-box w-full max-w-7xl">
            <RequestContributionDetailModal
              onClose={handleCloseModal}
              equipment={modalData}
              modalName={"Request Sent"}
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
}

export default RequestsSentLists;
