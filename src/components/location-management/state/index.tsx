"use client";

import React, { useRef, useState } from "react";
import DataGrid from "@/components/commonGrid/DataGrid";
import { RiEdit2Line, RiDeleteBinLine } from "react-icons/ri";
import { RxEyeOpen } from "react-icons/rx";
import { pageTypes } from "@/utils/constants";
import StateForm from "./stateForm";
import { handleServerError, toastAlert, formatDate } from "@/utils/helpers";
import api from "@/utils/api";

const stateHeader = [
    {
    name: "Country Name",
    fieldName: "country.countryName", 
    sorting: true,
    filter: true,
    type: "text",
    show: true,
    width: "auto",
   
  },
  {
    name: "State Name",
    fieldName: "stateName",
    sorting: true,
    filter: true,
    type: "text",
    show: true,
    width: "auto",
  },
  // {
  //   name: "Added Date",
  //   fieldName: "createdAt",
  //   formatter: (data: any) => (
  //     <span>{data.createdAt ? formatDate(data.createdAt, "d-m-y") : "--"}</span>
  //   ),
  //   sorting: true,
  //   filter: true,
  //   type: "date",
  //   show: true,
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


function StateComponent(props: any) {
  const showInvModalRef = useRef<HTMLDivElement>(null);
  const [refreshKey, setRefreshKey] = useState(0);
  const [pageType, setpageType] = useState<pageTypes>("list");
  const [showInvModal, setShowInvModal] = useState(false);
  const [modalData, setModalData] = useState<any>();
  const [isView, setIsView] = useState<boolean>(false);
  const [isEdit, setIsEdit] = useState<boolean>(false);

  const showInvOpenModal = () => setShowInvModal(true);
  const showInvCloseModal = () => setShowInvModal(false);

  const endPoint = `/state/getAllState`;

  const actionButtons = [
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
      icon: <RiDeleteBinLine />,
      title: "Delete",
      tooltip: "delete",
      show: props?.permission?.delete,
    },
  ];

  const clickOnAction = async (action: string, data: any) => {
    if (action === "View") {
      setModalData(data);
      setIsView(true);
      setIsEdit(false);
      showInvOpenModal();
    } else if (action === "Edit") {
      setModalData(data);
      setIsView(false);
      setIsEdit(true);
      showInvOpenModal();
    } else if (action === "Delete") {
           try {
            if (data.id) {
              const apiRes = await api.delete(`/state/deleteState/${data.id}`);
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
      setModalData(null);
      setIsView(false);
      setIsEdit(false);
      showInvOpenModal();
    }
    setpageType(formType);
  };

  const handleCloseModal = () => {
    showInvCloseModal();
    setModalData(null);
    setIsView(false);
    setIsEdit(false);
    setRefreshKey(prev => prev + 1);
  };

  return (
    <>
      <div>
      
        <DataGrid
          refreshKey={refreshKey}
          headerList={stateHeader}
          apiEndPoint={endPoint}
          actionButtons={actionButtons}
          clickOnAction={clickOnAction}
          toggleForm={toggleForm}
          pageName={"State"}
          // tableDataList={mockStateData}
           
            //  showColumn={true} 
             permission={props.permission}
          // height="h-[calc(100vh-350px)]"
        />
      </div>

      {showInvModal && (
        <div id="my_modal_state" className="modal modal-open" ref={showInvModalRef}>
          <div className="modal-box max-w-2xl">
            <StateForm
              data={modalData}
              isView={isView}
              isEdit={isEdit}
              onClose={handleCloseModal}
              setRefreshKey={setRefreshKey}
              toggleForm={toggleForm} 
              showInvCloseModal={showInvCloseModal}
            />
          </div>
        </div>
      )}
    </>
  );
}

export default StateComponent;








