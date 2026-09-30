"use client";

import api from "@/utils/api";
import { pageTypes } from "@/utils/constants";
import { formatDate, handleServerError, toastAlert } from "@/utils/helpers";
import { useRef, useState } from "react";
import { RiDeleteBinLine, RiEdit2Line } from "react-icons/ri";
import { RxEyeOpen } from "react-icons/rx";
import DataGrid from "../commonGrid/DataGrid";
// import RoleForm from "./roleForm";
import { CiEdit } from "react-icons/ci";
import SubjectsForm from "./subjectsForm";

const departmentsHeader  = [
  {
    name: "Name",
    fieldName: "name",
    sorting: true,
    filter: true,
    show: true,
    width: "auto",
  },
  {
    name: "Type",
    fieldName: "type",
    sorting: true,
    filter: true,
    show: true,
    width: "auto",
  },
  {
    name: "Description",
    fieldName: "description",
    sorting: true,
    filter: true,
    show: true,
    width: "auto",
  },
  {
    name: "Status",
    fieldName: "isActive",
    width: "auto",
    formatter: (data: any) => (
      <span>{data.status ? "Active" : "InActive"}</span>
    ),
    dropdownList: [
      { id: 1, value: "Active" },
      { id: 0, value: "InActive" },
    ],
    dataClass: (record: any) =>
      record?.status ? "activeClass" : "inActiveClass",
    bindName: "value",
    bindValue: "id",
    filter: true,
    show: true,
  },
];


function Department(props: any) {
  const showModalRef = useRef<HTMLDivElement>(null);

  const [pageType, setpageType] = useState<pageTypes>("list");
  const [roleData, setRoleData] = useState<any>();
  const [isView, setIsView] = useState<boolean>(false);
  const [isEdit, setIsEdit] = useState<boolean>(false);
  const [refreshKey, setRefreshKey] = useState<any>(0);
  const [showModal, setShowModal] = useState(false);

  const showModalOpen = () => setShowModal(true);
  const showModalClose = () => setShowModal(false);

  const endPoint = `/subjects/getAllSubjects`;
  // const Header = generateColumns(roleHeader,  actionButtons , clickOnAction);

  let actionButtons: any[] = [
    {
      icon: <RxEyeOpen />,
      title: "View",
      tooltip: "view",
      show: props?.permission?.view,
      // show: true,
    },
    {
      icon: <RiEdit2Line className="w-5 h-5 font-extrabold"/>,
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
      // show: true,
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
    showModalOpen();
    setpageType(formType);
  };

  const clickOnAction = async (e: string, data: any) => {
    if (e == "View") {
      setIsView(true);
      setRoleData(data);
      toggleForm("view");
    }

    if (e == "Edit") {
      setIsEdit(true);
      setRoleData(data);
      toggleForm("edit");
    }

    if (e == "Delete") {
      try {
        if (data.id) {
          const apiRes = await api.delete(`/subjects/deleteSubject/${data.id}`);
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
    <>
      <div className="">
        <DataGrid
          refreshKey={refreshKey}
          headerList={departmentsHeader}
          apiEndPoint={endPoint}
          actionButtons={actionButtons}
          clickOnAction={clickOnAction}
          toggleForm={toggleForm}
          pageName={"Subjects"}
          permission={props.permission}
          // tableDataList={mockRoleData}
          // showColumn={true}
          // showStatusInfoBtn={true}
          showAddButton={true}
        />
      </div>

      {showModal && (
        <SubjectsForm
          isOpen={true}
          data={roleData}
          isView={isView}
          isEdit={isEdit}
          toggleForm={toggleForm}
          setRefreshKey={setRefreshKey}
          showCloseModal={showModalClose}
        />
      )}
    </>
  );
}

export default Department;
