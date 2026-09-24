"use client";

import React, { useEffect, useRef, useState } from "react";
import DataGrid from "../commonGrid/DataGrid";
import { NODE_API_URL, pageTypes } from "@/utils/constants";
import { RxEyeOpen } from "react-icons/rx";
import { RiDeleteBinLine, RiEdit2Line } from "react-icons/ri";
import {
  getDealColor,
  getItemStatusColor,
  handleServerError,
} from "@/utils/helpers";
import { BiArrowBack, BiMessage } from "react-icons/bi";
import CustomBackButton from "@/commonUI/BackButton";
import CustomText from "@/commonUI/Text";
import { useRouter, useSearchParams } from "next/navigation";
import ContributionDetailModal from "../my-contribution/components/ContributionDetailModal";
import RequestContributionDetailModal from "./components/RequestContributionDetailModal";
import api from "@/utils/api";

const reqRecHeader = [
  //  {
  //     name: "Request ID",
  //     fieldName: "Requests",
  //     sorting: true,
  //     filter: true,
  //     show: true,
  //     width: "auto",
  //     formatter: (data: any) => {
  //       return (
  //         <span className="text-center font-medium">
  //           {data.Requests.map((request: any) => request.requestId) || "--"}
  //         </span>
  //       );
  //     },

  //   },
  {
    name: "",
    fieldName: "",
    formatter: (data: any) => {
      let findImage = data?.ItemImages?.find(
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
    name: "Item Name",
    fieldName: "itemName",
    sorting: true,
    filter: true,
    show: true,
    width: "auto",
    tooltip: true,
  },
  {
    name: "Condition",
    fieldName: "condition",
    sorting: true,
    filter: true,
    show: true,
    width: "auto",
    formatter: (data: any) => <span>{data.condition || "--"}</span>,
    dropdownList: [
      { id: "New", value: "New" },
      { id: "Like New", value: "Like New" },
      { id: "Good", value: "Good" },
      { id: "Fair", value: "Fair" },
      { id: "Needs repair", value: "Needs repair" },
    ],
    bindName: "value",
    bindValue: "id",
  },
  {
    name: "No. of Requests",
    fieldName: "Requests",
    sorting: true,
    filter: true,
    show: true,
    width: "auto",
    formatter: (data: any) => {
      return (
        <span className="text-center font-medium">
          {data?.Requests?.length}
        </span>
      );
    },
  },
  {
    name: "Item Status",
    fieldName: "itemStatus",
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
            data.itemStatus
          )}`}
        >
          {data.itemStatus || "--"}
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
];

function RequestReceivedList(props: any) {
  const [pageType, setpageType] = useState<pageTypes>("list");
  const [roleData, setRoleData] = useState<any>();
  const [isView, setIsView] = useState<boolean>(false);
  const [isEdit, setIsEdit] = useState<boolean>(false);
  const [refreshKey, setRefreshKey] = useState<any>(0);
  const [showDetailView, setShowDetailView] = useState<boolean>(false);
  const [selectedRequestData, setSelectedRequestData] = useState<any>(null);
  const [selectedRequestId, setSelectedRequestId] = useState<any>(null);
  const [showModal, setShowModal] = useState(false);
  const [modalData, setModalData] = useState<any>(null);
  const showViewDetailModalRef = useRef<HTMLDivElement>(null);

  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);

  const showModalOpen = () => setShowModal(true);
  const showModalClose = () => setShowModal(false);
  const searchParams = useSearchParams();
  const openIndividualGrid = searchParams?.get("openIndividualGrid");

  const router = useRouter();
  const endPoint = `/request/getAllReceivedItemRequest`;

  let endPoint2: any = `/request/getAllReceivedRequest/${selectedRequestId}`;

  // Add this function to fetch data by ID

  useEffect(() => {
    if (openIndividualGrid) {
      fetchRequestById();
      setSelectedRequestId(openIndividualGrid);
      setShowDetailView(true);
    }
  }, [openIndividualGrid]);

  const fetchRequestById = async () => {
    try {
      const apiRes = await api.get(
        `/request/getAllRequestByItemID/${openIndividualGrid}`
      );
      const result = apiRes?.data?.data;
      if (result) {
        setSelectedRequestId(result.id);
        setSelectedRequestData(result);
        // setShowDetailView(true);
      }
    } catch (error) {
      handleServerError(error);
      // handleBackToList();
    }
  };

  // Detail view header
  const detailHeader = [
    {
      name: "Request ID",
      fieldName: "requestId",
      sorting: true,
      filter: true,
      show: true,
      width: "auto",
    },
    {
      name: "Recipient",
      fieldName: "Recipient.name",
      sorting: true,
      filter: true,
      show: true,
      width: "auto",
    },
    // {
    //   name: "Condition",
    //   fieldName: "condition",
    //   sorting: true,
    //   filter: true,
    //   show: true,
    //   width: "auto",
    // },
    // {
    //   name: "Usage",
    //   fieldName: "usage",
    //   sorting: true,
    //   filter: true,
    //   show: true,
    //   width: "auto",
    // },
    {
      name: "Type",
      fieldName: "Recipient.role.roleName",
      sorting: true,
      filter: true,
      show: true,
      width: "auto",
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
            className={`px-2 py-1   border-2 rounded-xl text-sm  ${getDealColor(
              data.status
            )}`}
          >
            {data.status}
          </span>
        );
      },
    },
  ];

  // Detail view action buttons
  const actionButtonReqRecIndividual = [
    {
      icon: <RiEdit2Line />,
      title: "Edit",
      tooltip: "edit",
      show: props?.permission?.edit,
    },
    {
      icon: <BiMessage />,
      title: "Message",
      tooltip: "message",
      show: true,
    },
  ];

  let actionButtonReqRec: any[] = [
    {
      icon: <RxEyeOpen />,
      title: "View",
      tooltip: "view",
      show: props?.permission?.view,
    },
  ];

  // toggleform
  const toggleForm = (
    formType: pageTypes = pageType == "list" ? "add" : "list"
  ) => {
    if (formType === "list") {
      setRoleData("");
      setIsView(false);
      setIsEdit(false);
    }
    setpageType(formType);
  };

  const clickOnActionReqRec = async (e: string, data: any) => {
    if (e == "View") {
      setSelectedRequestId(data.id);
      endPoint2 = `/request/getAllReceivedRequest/${data.id}`;
      setSelectedRequestData(data);
      setShowDetailView(true);
    }

    // if (e == "Edit") {
    //   setIsEdit(true);
    //   setRoleData(data);
    //   toggleForm("edit");
    // }

    // if (e == "Message") {
    //   // setIsEdit(true);
    //   // setRoleData(data);
    //   // toggleForm("edit");
    //   router.push(`/message`);
    // }
  };

  const handleCloseModal = () => {
    showModalClose();
    setModalData(null);
    setIsView(false);
    setIsEdit(false);
  };

  const clickOnActionReqRecIndividual = async (e: string, data: any) => {
    if (e == "View") {
      // showModalOpen();
      // setModalData(data);
      setIsView(true);
      setIsEdit(false);
    }

    if (e == "Edit") {
      showModalOpen();
      setModalData(data);
      setIsEdit(true);
      setRoleData(data);
      toggleForm("edit");
    }

    if (e == "Delete") {
      try {
      } catch (error: any) {
        handleServerError(error);
      }
    }
    if (e == "Message") {
      router.push(`/message`);
    }
  };

  const handleBackToList = () => {
    setShowDetailView(false);
    setSelectedRequestData(null);
    setShowModal(false);
    setModalData(null);
    window.history.replaceState({}, "", "/requests/request-received");
  };

  const handleRowClick = (data: any) => {
    setSelectedRequestId(data.id);
    endPoint2 = `/request/getAllReceivedRequest/${data.id}`;
    setSelectedRequestData(data);
    setShowDetailView(true);
  };

  if (showDetailView && selectedRequestData) {
    return (
      <div>
        <div className="flex items-start md:items-center   flex-col md:flex-row justify-between ml-0 mt-4 sm:-mb-12">
          <div className="flex justify-between items-center  gap-2">
            <div onClick={handleBackToList} className="cursor-pointer">
              <BiArrowBack size={20} />
            </div>
            <CustomText className="text-xl flex items-center gap-2 font-semibold text-primary ">
              Received Request
              <span className="text-sm  text-primary bg-primary/10 rounded-xl px-2 py-1  truncate  break-all  max-w-[200px]  ">
                {selectedRequestData.itemName}
              </span>
            </CustomText>
            <CustomText className="text-sm  text-green-600 bg-green-100 font-medium rounded-xl px-2 py-1 ">
              {selectedRequestData.itemStatus}
            </CustomText>
          </div>
          {/* <div className="flex items-center">
            <CustomBackButton
              onClick={handleBackToList}
              className="bg-primary text-2xl text-white p-3 hover:bg-primary/90"
            />
          </div> */}
        </div>

        <DataGrid
          refreshKey={refreshKey}
          headerList={detailHeader}
          actionButtons={actionButtonReqRecIndividual}
          clickOnAction={clickOnActionReqRecIndividual}
          // pageName="Request Details"
          permission={false}
          // tableDataList={selectedRequestData.details}
          showAddButton={false}
          showFilters={false}
          apiEndPoint={endPoint2}
          showStatusInfoBtn={true}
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
                modalName={"Request Received"}
                isRequest={true}
                isEdit={isEdit}
                setRefreshKey={setRefreshKey}
              />
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="mt-0">
      <DataGrid
        refreshKey={refreshKey}
        headerList={reqRecHeader}
        actionButtons={actionButtonReqRec}
        clickOnAction={clickOnActionReqRec}
        toggleForm={toggleForm}
        pageName={"Received Request"}
        permission={false}
        // tableDataList={mockReceivedData}
        apiEndPoint={endPoint}
        onRowClick={handleRowClick}
        showStatusInfoBtn={true}
      />
    </div>
  );
}

export default RequestReceivedList;
