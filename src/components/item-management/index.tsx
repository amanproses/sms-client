import DataGrid from "@/components/commonGrid/DataGrid";
import api from "@/utils/api";
import {
  DEAL_STATUS,
  ITEM_STATUS,
  NODE_API_URL,
  pageTypes,
} from "@/utils/constants";
import {
  formatDate,
  getItemStatusColor,
  handleServerError,
  toastAlert,
} from "@/utils/helpers";
import React, { useEffect, useRef, useState } from "react";
import { RiDeleteBinLine, RiEdit2Line } from "react-icons/ri";
import { RxEyeOpen } from "react-icons/rx";
import ContributionDetailModal from "../my-contribution/components/ContributionDetailModal";
import CustomText from "@/commonUI/Text";

function ItemManagement(props: any) {
  const [refreshKey, setRefreshKey] = useState<any>(0);
  const [pageType, setPageType] = useState<pageTypes>("list");
  const [modalData, setModalData] = useState<any>();
  const [isView, setIsView] = useState<boolean>(false);
  const [isEdit, setIsEdit] = useState<boolean>(false);
  const [showModal, setShowModal] = useState(false);
  const showModalRef = useRef<HTMLDivElement>(null);

  const endPoint = `/item/itemManagement`;

  const showModalOpen = () => setShowModal(true);
  const showModalClose = () => setShowModal(false);

  const itemHeader = [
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
      type: "text",
      show: true,
      width: "auto",
      tooltip: true,
    },
    {
      name: "Brand Name",
      fieldName: "brandName",
      sorting: true,
      filter: true,
      type: "text",
      show: true,
      width: "auto",
      tooltip: true,
    },
    {
      name: "Model Name",
      fieldName: "modelName",
      sorting: true,
      filter: true,
      type: "text",
      show: true,
      width: "auto",
      tooltip: true,
    },
    {
      name: "Listing Date",
      fieldName: "listingDate",
      sorting: true,
      filter: false,
      type: "date",
      show: true,
      width: "auto",
      formatter: (data: any) => (
        <span>
          {data.listingDate ? formatDate(data.listingDate, "d-m-y") : "--"}
        </span>
      ),
    },
    {
      name: "Availability Date",
      fieldName: "availabilityDate",
      sorting: true,
      filter: true,
      type: "date",
      show: true,
      width: "auto",
      formatter: (data: any) => (
        <span>
          {data.availabilityDate ? formatDate(data.availabilityDate, "d-m-y") : "--"}
        </span>
      ),
    },
    {
      name: "Expiry Date",
      fieldName: "expiryDate",
      sorting: true,
      filter: true,
      type: "date",
      show: true,
      width: "auto",
      formatter: (data: any) => (
        <span>
          {data.expiryDate ? formatDate(data.expiryDate, "d-m-y") : "--"}
        </span>
      ),
    },

    {
      name: "Requests",
      fieldName: "Requests",
      sorting: false,
      filter: false,
      type: "text",
      show: true,
      width: "auto",
      formatter: (data: any) => (
        <span className="text-center font-medium">
          {Array.isArray(data.Requests) ? data.Requests.length : 0}
        </span>
      ),
    },
    {
      name: "Claimed/Reserved By",
      fieldName: "searchRecipientName",
      sorting: false,
      filter: false,
      type: "text",
      show: true,
      width: "auto",
      formatter: (data: any) => {
        return <span>{data.RecipientItem?.[0]?.Recipient?.name}</span>;
      },
    },
    {
      name: "Item Status",
      fieldName: "itemStatus",
      width: "auto",
      formatter: (data: any) => {
        return (
          <span
            className={`py-1 rounded-sm text-sm font-medium ${getItemStatusColor(
              data.itemStatus
            )}`}
          >
            {data.itemStatus}
          </span>
        );
      },
      dropdownList: [
        { id: "Available", value: "Available" },
        { id: "Reserved", value: "Reserved" },
        { id: "Claimed", value: "Claimed" },
        { id: "Expired", value: "Expired" },
        { id: "Withdrawn", value: "Withdrawn" },
        { id: "Draft", value: "Draft" },
        { id: "Unavailable", value: "Unavailable" },
      ],
      bindName: "value",
      bindValue: "id",
      filter: true,
      show: true,
    },
  ];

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
    //   icon: <RiDeleteBinLine />,
    //   title: "Delete",
    //   tooltip: "delete",
    //   show: true,
    // },
  ];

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
      showModalOpen();
    }
    setPageType(formType);
  };

  const clickOnAction = async (e: string, data: any) => {
    if (e == "View") {
      setIsView(true);
      setModalData(data);
      toggleForm("view");
    }
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setModalData(null);
    setIsView(false);
    setIsEdit(false);
  };
  const handleRowClick = (data: any) => {
    setModalData(data);
    setIsView(true);
    showModalOpen();
  };

  return (
    <div className="mt-6">
      <DataGrid
        refreshKey={refreshKey}
        headerList={itemHeader}
        apiEndPoint={endPoint}
        actionButtons={actionButtons}
        clickOnAction={clickOnAction}
        toggleForm={toggleForm}
        permission={{ add: false, edit: true, delete: true, view: true }}
        // height="h-[calc(100vh-350px)]"
        showAddButton={false}
        onRowClick={handleRowClick}
        showStatusInfoBtn={true}
      />

      {showModal && (
        <div id="my_modal_1" className="modal modal-open" ref={showModalRef}>
          <div className="modal-box max-w-6xl">
            <ContributionDetailModal
              onClose={handleCloseModal}
              equipment={modalData}
              type={"admin"}
            />
          </div>
        </div>
      )}
    </div>
  );
}

export default ItemManagement;
