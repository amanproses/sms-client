"use client";

import React, { useRef, useState, useEffect } from "react";
import DataGrid from "@/components/commonGrid/DataGrid";
import { RiEdit2Line, RiDeleteBinLine } from "react-icons/ri";
import { RxEyeOpen } from "react-icons/rx";
import { pageTypes } from "@/utils/constants";
import LocationForm from "./locationForm";
import { handleServerError, toastAlert } from "@/utils/helpers";
import api from "@/utils/api";
import { formatDate } from "@/utils/helpers";



const locationHeader = [
  {
    name: "City Name",
    fieldName: "city.cityName",
    sorting: true,
    filter: true,
    type: "text",
    show: true,
    width: "auto",
    formatter: (data: any) => {
      return <span>{data.city?.cityName || "--"}</span>;
    },
  },
  {
    name: "State Name",
    fieldName: "city.state.stateName",
    sorting: true,
    filter: true,
    type: "text",
    show: true,
    width: "auto",
    formatter: (data: any) => {
      return <span>{data.city?.state?.stateName || "--"}</span>;
    },
  },
  {
    name: "Country Name",
    fieldName: "city.state.country.countryName",
    sorting: true,
    filter: true,
    type: "text",
    show: true,
    width: "auto",
    formatter: (data: any) => {
      return <span>{data.city?.state?.country?.countryName || "--"}</span>;
    },
  },
  {
    name: "Beach Name",
    fieldName: "beachName",
    sorting: true,
    filter: true,
    type: "text",
    show: true,
    width: "auto",
    formatter: (data: any) => {
      return <span>{data.beachName || "--"}</span>;
    },
  },
  // {
  //   name: "Added Date",
  //   fieldName: "createdAt",
  //   sorting: true,
  //   filter: true,
  //   type: "date",
  //   show: true,
  //   formatter: (data: any) => (
  //     <span>{data.createdAt ? formatDate(data.createdAt, "d-m-y") : "--"}</span>
  //   ),
  // },
];

function LocationComponent(props: any) {
  const showInvModalRef = useRef<HTMLDivElement>(null);
  const [refreshKey, setRefreshKey] = useState(0);
  const [pageType, setpageType] = useState<pageTypes>("list");
  const [showInvModal, setShowInvModal] = useState(false);
  const [modalData, setModalData] = useState<any>();
  const [isView, setIsView] = useState<boolean>(false);
  const [isEdit, setIsEdit] = useState<boolean>(false);

  const showInvOpenModal = () => setShowInvModal(true);
  const showInvCloseModal = () => setShowInvModal(false);
  const endPoint = `/location/getAllLocation`;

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
          const apiRes = await api.delete(`/location/deleteLocation/${data.id}`);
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
    setRefreshKey((prev) => prev + 1);
  };

  return (
    <>
      <div>
        <DataGrid
          refreshKey={refreshKey}
          headerList={locationHeader}
          apiEndPoint={endPoint}
          actionButtons={actionButtons}
          clickOnAction={clickOnAction}
          toggleForm={toggleForm}
          pageName={"Location"}
          // tableDataList={mockLocationData}
          // showAddButton={true}
          // showColumn={true}
          permission={props.permission}
          // height="h-[calc(100vh-350px)]"
        />
      </div>

      {showInvModal && (
        <div
          id="my_modal_location"
          className="modal modal-open"
          ref={showInvModalRef}
        >
          <div className="modal-box max-w-2xl">
            <LocationForm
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

export default LocationComponent;




