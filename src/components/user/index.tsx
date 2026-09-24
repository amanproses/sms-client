"use client";

import React, { useEffect, useReducer, useRef, useState } from "react";
import HeaderArea from "../moduleUi/headerArea";
import Link from "next/link";
import { GoPlusCircle } from "react-icons/go";

import { formatDate, getStatusColor,getKycStatusColor, handleServerError, toastAlert } from "@/utils/helpers";
import { RxEyeOpen } from "react-icons/rx";
import { RiDeleteBinLine, RiEdit2Line } from "react-icons/ri";
import { pageTypes, DefaultItemsPerPage } from "@/utils/constants";
import api from "@/utils/api";
import DataGrid from "../commonGrid/DataGrid";
import StaffForm from "./staffForm";
import CustomButton from "@/commonUI/Button";
import Logo from "../mainLayout/Logo";
import UserViewForm from "./userViewForm";
import CustomBackButton from "@/commonUI/BackButton";
import router from "next/router";
import { format } from "path";

const userHeader = [
  {
    name: "Type",
    fieldName: "userType",
    sorting: true,
    filter: true,
    type: "text",
    // width: "auto",
    formatter: (data: any) => (
      <div className="flex items-center gap-2">
        <span>{data.userType}</span>
      </div>
    ),
    show: true,
    width: "auto",
  },{
    name: "Organization/ Individual Name",
    fieldName: "name",
    sorting: true,
    filter: true,
    type: "text",
    show: true,
    width: "auto",
  },
    {
    name : "Submitted On",
    fieldName: "createdAt",
    sorting: true,
    filter: true,
    type: "date",
    show: true,
    formatter: (data: any) => (
      <span>{data.createdAt ? formatDate(data.createdAt , "d-m-y") : ""}</span>
    ),
    width: "auto",
  },

  {
    name: "KYC Status",
    fieldName: "KYCStatus",
    sorting: true,
    filter: true,
    type: "text",
    show: true,
 
   formatter: (data: any) => {   
        
        return (
          <span className={` py-1 rounded-sm text-sm font-medium ${getKycStatusColor(data.KYCStatus)}`}>
            {data.KYCStatus}
          </span>
        );
      },
      dropdownList: [
        { id: "Approved", value: "Approved" },
        { id: "Rejected", value: "Rejected" },
        { id: "Submitted", value: "Submitted" },
        { id: "needs_action", value: "needs_action" },
      ],
    bindName: "value",
    bindValue: "id",
    width: "auto",
  },
  {
    name: "Email",
    fieldName: "email",
    sorting: true,
    filter: true,
    type: "text",
    show: true,
    width: "auto",
  },
  {
    name: "Mobile Number",
    fieldName: "mobile",
    sorting: true,
    filter: true,
    type: "text",
    show: true,
    width: "auto",
  },

  {
    name: "Status",
    fieldName: "isActive",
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
    width: "auto",  
  },
];

const staffHeader = [
  {
    name: "Username",
    fieldName: "name",
    sorting: true,
    filter: true,
    type: "text",
    width: "auto",
    formatter: (data: any) => (
      <div className="flex items-center gap-2">
        <span>{data.name}</span>
      </div>
    ),
    show: true,
    
  },
  {
    name: "Mobile Number",
    fieldName: "mobile",
    sorting: true,
    filter: true,
    type: "text",
    show: true,
    width: "auto",
  },
  {
    name: "Email",
    fieldName: "email",
    sorting: true,
    filter: true,
    type: "text",
    show: true,
    width: "auto",
  },
  {
    name: "Role",
    fieldName: "role.roleName",
    sorting: true,
    filter: true,
    type: "text",
    show: true,
    formatter: (data: any) => <span>{data.role?.roleName || "--"}</span>,
    className: "text-nowrap",
    width: "auto",
  },
  
  {
    name: "Status",
    fieldName: "isActive",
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
    width: "auto",
  },
];

function User(props: any) {
  const [pageType, setpageType] = useState<pageTypes>("list");
  const [roleList, setRoleList] = useState<any>([]);
  const [userData, setUserData] = useState<any>();
  const [isView, setIsView] = useState<boolean>(false);
  const [isEdit, setIsEdit] = useState<boolean>(false);
  const [refreshKey, setRefreshKey] = useState<any>(0);
  const [activeTab, setActiveTab] = useState<string>("user");
  const [selectedHeader, setSelectedHeader] = useState<any>(staffHeader);
  const [showModal, setShowModal] = useState(false);
  const showModalRef = useRef<HTMLDivElement>(null);
  const showModalOpen = () => setShowModal(true);
  const showModalClose = () => setShowModal(false);
  useEffect(() => {}, [showModal, userData]);

  const tabOptions = [
    { id: "user", label: "Users" },
    { id: "staff", label: "Staff" },
  ];

  useEffect(() => {
    const newHeader = activeTab === "staff" ? staffHeader : userHeader;
    setSelectedHeader(newHeader);
  }, [activeTab]);



  const handleTabChange = (tabId: string) => {
    setActiveTab(tabId);
    setSelectedHeader(tabId === "staff" ? staffHeader : userHeader);
    setRefreshKey((prev: any) => prev + 1);
    setIsView(false);
    setIsEdit(false);
    setUserData(null);
    showModalClose();
  };

  const getEndPoint = () => {
    return activeTab === "staff"
      ? `/user/getAllUser?type=${activeTab}`
      : `/user/getAllUser?type=${activeTab}`;
  };

 
  // const getHeader = () => {
  //   useEffect(() => {
  //     setSelectedHeader(activeTab === "staff" ? staffHeader : userHeader);
  //   }, [activeTab]);
  //   console.log(selectedHeader, "selectedHeaderselectedHeader");
  //   return selectedHeader;
  // };

  const getDeleteEndpoint = (id: string) => {
    return activeTab === "staff"
      ? `/user/deleteUser/${id}`
      : `user/deleteUser/${id}`;
  };

  let actionButtons: any[] = [
    {
      icon: <RxEyeOpen />,
      title: "View",
      tooltip: "view",
      show: props?.permission?.view,
    },
    {
      icon: <RiEdit2Line />,
      title: "Edit",
      tooltip: "edit",
      show: props?.permission?.edit,
    },
    {
      icon: <RiDeleteBinLine />,
      title: "Delete",
      tooltip: "delete",
      confirmBox: {
        title: "Are you sure ?",
        confirmText: "Yes",
        cancelText: "Cancel",
      },
      show: props?.permission?.delete,
    },
  ];

  useEffect(() => {
    getRoleList();
  }, []);
  const getRoleList = async () => {
    try {
      let roles = await api.get(`role/getRoles`);
      setRoleList(roles.data.data);
    } catch (error) {
      handleServerError(error);
    }
  };

  // toggleform

  const toggleForm = (
    formType: pageTypes = pageType == "list" ? "add" : "list"
  ) => {
    if (formType === "list") {
      setIsView(false);
      setIsEdit(false);
    }

    if (formType === "add") {
      setIsView(false);
      setIsEdit(false);
      setUserData(null);
    }

    if (formType === "view") {
      setIsView(true);
      setIsEdit(false);
    }

    if (formType === "edit") {
      setIsView(false);
      setIsEdit(true);
    }

    showModalOpen();
    setpageType(formType);
  };

  const clickOnAction = async (e: string, data: any) => {
    setUserData(data);

    if (e == "View") {
      setIsView(true);
      setIsEdit(false);
      toggleForm("view");
    }
    if (e == "Edit") {
      setIsView(false);
      // setUserData(data);
      setIsEdit(true);
      toggleForm("edit");
    }
    if (e == "Delete") {
      try {
        if (data.id) {
          const apiRes = await api.delete(getDeleteEndpoint(data.id));
          const result = apiRes?.data?.data;
          setRefreshKey((prev: any) => prev + 1);

          toastAlert("success", "Delete successfully.");
        }
      } catch (error: any) {
        handleServerError(error);
      }
    }
  };

  const handleCloseModal = () => {
    showModalClose();
    setIsView(false);
    setIsEdit(false);
    setRefreshKey((prev: any) => prev + 1);
    setUserData(null);
  };

 


  return (
    <>
      {/* Tab Navigation */}
      <div className="-mb-13 mt-3 flex flex-col gap-4 md:flex-row lg:flex-row md:justify-between items-start">
      <div className="flex gap-0 space-x-0 relative z-10 bg-white border border-gray-200 rounded-lg pt-1 px-3 sm:px-0 overflow-x-auto">
          {tabOptions.map((tab) => (
            <div className="border-b-4 border-primary">
            <button
              key={tab.id}
              onClick={() => handleTabChange(tab.id)}
              className={`px-4 md:px-6 lg:px-6 py-2 rounded-lg rounded-b-none! font-medium cursor-pointer ${
                activeTab === tab.id
                  ? "bg-primary text-white"
                  : "bg-gray-100/0 text-primary hover:bg-gray-200"
              }`}
            >
              {tab.label}
            </button>
            </div>
          ))}
        </div>
        {/* <div>
          {activeTab === "staff" && (
            <CustomButton onClick={() => toggleForm("add")}>
              Add Staff
            </CustomButton>
          )}
        </div> */}
      </div>

      <div>
        
        <DataGrid
          refreshKey={refreshKey}
          headerList={selectedHeader}
          apiEndPoint={getEndPoint()}
          actionButtons={actionButtons}
          clickOnAction={clickOnAction}
          permission={props.permission}
          toggleForm={toggleForm}
          showColumn={true}
          pageName={"Staff"}
         showAddButton={activeTab === "staff" && props?.permission?.add}
        />
      </div>

      {showModal && (
        <>
          {activeTab === "staff" ? (
            <div
              id="my_modal_1"
              className="modal modal-open"
              ref={showModalRef}
            >
              <div className="modal-box max-w-xl">
                <StaffForm
                  data={userData}
                  isView={isView}
                  isEdit={isEdit}
                  toggleForm={toggleForm}
                  roleList={roleList}
                  showInvCloseModal={showModalClose}
                  setRefreshKey={setRefreshKey}
                />
              </div>
            </div>
          ) : (
            ""
          )}
          {activeTab === "user" ? (
            <div
              id="my_modal_1"
              className="modal modal-open"
              ref={showModalRef}
            >
              <div className="modal-box max-w-full">
                <UserViewForm
                  data={userData}
                  isView={isView}
                  isEdit={isEdit}
                  onClose={handleCloseModal}
                  setRefreshKey={setRefreshKey}
                  setIsView={setIsView}
                  setIsEdit={setIsEdit}
                />
              </div>
            </div>
          ) : (
            ""
          )}
        </>
      )}
    </>
  );
}

export default User;
