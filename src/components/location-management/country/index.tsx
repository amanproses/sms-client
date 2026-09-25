"use client";

import React, { useRef, useState } from "react";
import DataGrid from "@/components/commonGrid/DataGrid";
import { RiEdit2Line, RiDeleteBinLine } from "react-icons/ri";
import { RxEyeOpen } from "react-icons/rx";
import { pageTypes } from "@/utils/constants";
import CountryForm from "./countryForm";
import api from "@/utils/api";
import { formatDate, handleServerError, toastAlert } from "@/utils/helpers";

const countryHeader = [
  {
    name: "Country Name",
    fieldName: "countryName",
    sorting: true,
    filter: true,
    type: "text",
    width: "auto",
  },
  // {
  //   name: "Added Date",
  //   fieldName: "createdAt",
  //   formatter: (data: any) => (
  //     <span>{data.createdAt ? formatDate(data.createdAt, "d-m-y") : "--"}</span>
  //   ),
  //   type: "date",
  //   sorting: true,
  //   filter: true,
  // },
    {
    name: "Status",
    fieldName: "isActive",
    width: "auto",
   formatter: (data: any) => (
      <span>{data.isActive ? "Active" : "InActive"}</span>
    ),
    dropdownList: [
      { id: 1, value: "Active" },
      { id: 0, value: "InActive" },
    ],
    dataClass: (record: any) =>
      record?.isActive ? "activeClass" : "inActiveClass",
    bindName: "value",
    bindValue: "id",
    filter: true,
    show: true,
  },
  
];



function CountryComponent(props: any) {
  const showInvModalRef = useRef<HTMLDivElement>(null);

  const [refreshKey, setRefreshKey] = useState(0);
  const [pageType, setpageType] = useState<pageTypes>("list");
  const [showInvModal, setShowInvModal] = useState(false);
  const [roleData, setRoleData] = useState<any>();
  const [isView, setIsView] = useState<boolean>(false);
  const [isEdit, setIsEdit] = useState<boolean>(false);

  const showInvOpenModal = () => setShowInvModal(true);
  const showInvCloseModal = () => setShowInvModal(false);

  const endPoint = `/country/getAllCountry`;

  const actionButtons = [
    {
      icon: <RxEyeOpen />,
      title: "View",
      tooltip: "view",
      // show: props.permission.view,
      show: true,
    },
    {
      icon: <RiEdit2Line />,
      title: "Edit",
      tooltip: "edit",
      // show: props.permission.edit,
      show: true,
    },
    {
      icon: <RiDeleteBinLine />,
      title: "Delete",
      tooltip: "delete",
      // show: props.permission.delete,
      show: true,
    },
  ];

  const clickOnAction = async (action: string, data: any) => {
    if (action === "View") {
      setRoleData(data);
      setIsView(true);
      setIsEdit(false);
      showInvOpenModal();
    } else if (action === "Edit") {
      setRoleData(data);
      setIsView(false);
      setIsEdit(true);
      showInvOpenModal();
    } else if (action === "Delete") {
      try {
        if (data.id) {
          const apiRes = await api.delete(`/country/deleteCountry/${data.id}`);
          const result = apiRes?.data;
          if (result) {
            setRefreshKey((prev: any) => prev + 1);
            toastAlert("success", apiRes?.data?.msg);
          }
        }
      } catch (error: any) {
        handleServerError(error);
      }
    }
  };

  const toggleForm = (formType: any) => {
    // console.log(`Toggle form: ${formType}`);
    if (formType !== "list") {
      setRoleData("");
      setIsView(false);
      setIsEdit(false);
      showInvOpenModal();
    }
    setpageType(formType);
  };

  return (
    <>
      <div>
        <DataGrid
          refreshKey={refreshKey}
          headerList={countryHeader}
          apiEndPoint={endPoint}
          actionButtons={actionButtons}
          clickOnAction={clickOnAction}
          toggleForm={toggleForm}
          pageName={"Country"}
          // tableDataList={mockCountryData}
          showAddButton={true}
          //  showColumn={true}
          permission={props.permission}
          // height="h-[calc(100vh-350px)]"
        />
      </div>

      {showInvModal && (
        <div id="my_modal_1" className="modal modal-open" ref={showInvModalRef}>
          <div className="modal-box max-w-2xl">
            <CountryForm
              data={roleData}
              isView={isView}
              isEdit={isEdit}
              toggleForm={toggleForm}
              showInvCloseModal={showInvCloseModal}
              setRefreshKey={setRefreshKey}
            />
          </div>
        </div>
      )}
    </>
  );
}

export default CountryComponent;
