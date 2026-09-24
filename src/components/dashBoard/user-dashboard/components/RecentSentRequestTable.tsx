"use client";

import React, { useEffect, useRef, useState } from "react";
import CustomText from "@/commonUI/Text";
import { FiEye, FiTrash2 } from "react-icons/fi";
import DataGrid from "@/components/commonGrid/DataGrid";
import CustomButton from "@/commonUI/Button";
import { RxEyeOpen } from "react-icons/rx";
import { handleServerError, toastAlert } from "@/utils/helpers";
import api from "@/utils/api";
import { RiDeleteBinLine, RiEdit2Line } from "react-icons/ri";
import { BiMessage } from "react-icons/bi";
import { pageTypes } from "@/utils/constants";
import { useRouter } from "next/navigation";
import RequestContributionDetailModal from "@/components/requests-received-list/components/RequestContributionDetailModal";

const RecentSentRequestTable: any = ({ sentReqPermObj }: any) => {
  const [refreshKey, setRefreshKey] = useState<any>(0);
  const [totalCount, setTotalCount] = useState<any>(0);

  const [pageType, setpageType] = useState<pageTypes>("list");

  const [isView, setIsView] = useState<boolean>(false);
  const [isEdit, setIsEdit] = useState<boolean>(false);
  const [showModal, setShowModal] = useState(false);
  const showViewDetailModalRef = useRef<HTMLDivElement>(null);
  const [modalData, setModalData] = useState<any>(null);

  const [selectedEquipment, setSelectedEquipment] = useState<any>(null);

  const showModalOpen = () => setShowModal(true);
  const showModalClose = () => setShowModal(false);

  const headerList = [
    {
      name: "Request ID",
      fieldName: "requestId",
      sorting: false,
      filter: true,
      show: true,
      width: "auto",
    },
    {
      name: "Item Name",
      fieldName: "Item.itemName",
      sorting: false,
      filter: true,
      show: true,
      width: "auto",
    },
    {
      name: "Contributor Name",
      fieldName: "Donor.name",
      sorting: false,
      filter: true,
      show: true,
      width: "auto",
    },
    {
      name: "Item Status",
      fieldName: "Item.itemStatus",
      sorting: false,
      filter: true,
      show: true,
      width: "auto",
    },
    {
      name: " Deal Status",
      fieldName: "status",
      sorting: false,
      filter: true,
      show: true,
      width: "auto",
    },
  ];

  let actionButtons = [
    {
      icon: <RxEyeOpen />,
      title: "View",
      tooltip: "view",
      show: sentReqPermObj?.view,
      // show: true,
    },
    {
      icon: <RiEdit2Line />,
      title: "Edit",
      tooltip: "edit",
      show: sentReqPermObj?.edit,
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
        sentReqPermObj?.delete &&
        row.status !== "Claimed" &&
        row.status !== "Accepted",
      // show: true,
    },
  ];
  const router = useRouter();
  const handleCloseModal = () => {
    showModalClose();
    setSelectedEquipment(null);
    // getMyContributionList();
  };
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

  useEffect(() => {
    const fetchRecentRequests = async () => {
      try {
        const response = await api.get("/dashboard/getAllSentRequestsCount");
        setTotalCount(response.data.data || 0);
      } catch (error) {
        handleServerError(error);
      }
    };
    fetchRecentRequests();
  }, []);

  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-4">
      <div className="flex justify-between items-center gap-3">
        <div className="flex-1 sm:flex justify-between items-center">
          <CustomText className="text-lg font-medium text-secondary">
            Recent Sent Requests
          </CustomText>
          <CustomText className="text-gray-500 text-sm">
            Total Number :{" "}
            <span className="font-semibold text-black">{totalCount}</span>
          </CustomText>
        </div>
        <div className="flex items-center gap-3">
          <CustomButton
            onClick={() => router.push("/requests/request-sent")}
            className="btn-sm bg-white! text-primary! border! border-accent!"
          >
            View All
          </CustomButton>
        </div>
      </div>
      <div className="">
        <DataGrid
          headerList={headerList}
          apiEndPoint="/request/getAllSentRequesttopthree" 
          actionButtons={actionButtons}
          clickOnAction={clickOnAction}
          refreshKey={refreshKey}
          // checkbox={false}
          showAddButton={false}
          showFilters={false}
          showClearFilter={false}
          height="md:h-[200px]"
          showExport={false}
          showPagination={false}
        />

        {showModal && (
          <div
            id="my_modal"
            className="modal modal-open "
            ref={showViewDetailModalRef}
          >
            <div className="modal-box w-full max-w-6xl">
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
    </div>
  );
};

export default RecentSentRequestTable;
