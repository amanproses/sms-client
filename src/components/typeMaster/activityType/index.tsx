import DataGrid from '@/components/commonGrid/DataGrid';
import api from '@/utils/api';
import { pageTypes } from '@/utils/constants';
import { handleServerError, toastAlert } from '@/utils/helpers';
import React, { useEffect, useState } from 'react'
import { RiDeleteBinLine, RiEdit2Line } from 'react-icons/ri';
import { RxEyeOpen } from 'react-icons/rx';
import ItemActivityForm from './activityTypeForm';

export default function ActivityType(props: any) {
    const [refreshKey, setRefreshKey] = useState(0);
    const [activityData, setActivityData] = useState<any>();
    const [modelData, setModelData] = useState<any>();
    const [pageType, setpageType] = useState<pageTypes>("list");
    const [isView, setIsView] = useState<boolean>(false);
    const [isEdit, setIsEdit] = useState<boolean>(false);
    const showActivityOpenModal = () => {props.setShowActivityModal(true);};
    const showActivityCloseModal = () => {
        setModelData(null);
        setIsView(false);
        setIsEdit(false);
        props.setShowActivityModal(false);
    };
    const endPoint = `/activity-type/getAllActivityType`;
   
    const activityHeader = [
        {
            name: "Activity Type",
            fieldName: "activityTypeName",
            sorting: true,
            filter: true,
            type: "text",
            show: true,
            width: "auto",
        },
        // {
        //     name: "After how many days it expires",
        //     fieldName: "expirydays",
        //     sorting: true,
        //     filter: true,
        //     type: "text",
        //     show: true,
        //     width: "auto",
        //     // formatter: (data: any) => (
        //     //     <span>
        //     //         {data["role.roleName"] || "--"}
        //     //     </span>
        //     // ),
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
    const actionButtons = [
        {
            icon: <RxEyeOpen />,
            title: "View",
            tooltip: "view",
            show: true,
            // show: props?.permission?.view,
        },
        {
            icon: <RiEdit2Line />,
            title: "Edit",
            tooltip: "edit",

            show: true,
            // show: props?.permission?.edit,
        },
        {
            icon: <RiDeleteBinLine />,
            title: "Delete",
            tooltip: "delete",
            show: true,
            // show: props?.permission?.delete,
        },
    ];
    const clickOnAction = async (action: string, data: any) => {
        if (action === "View") {
            setModelData(data);
            setIsView(true);
            setIsEdit(false);
            showActivityOpenModal();
        } else if (action === "Edit") {
            setModelData(data);
            setIsView(false);
            setIsEdit(true);
            showActivityOpenModal();
        } else if (action === "Add") {
           
            setModelData(null);
            setIsView(false);
            setIsEdit(false);
            showActivityOpenModal();
        } else if (action === "Delete") {
            try {
                if (data.id) {
                    const apiRes = await api.delete(`/activity-type/deleteActivityType/${data.id}`);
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
    const toggleForm = (formType: any) => {
        if (formType === "add") {
     
            setActivityData(null);
            setModelData(null);
            setIsView(false);
            setIsEdit(false);
            showActivityOpenModal();
        } else if (formType === "list") {
            setActivityData(null);
            setModelData(null);
            setIsView(false);
            setIsEdit(false);
            showActivityCloseModal();
        }
        setpageType(formType);
    };
    return (
        <>
            <div className=''>
                <DataGrid
                    refreshKey={refreshKey}
                    headerList={activityHeader}
                    apiEndPoint={endPoint}
                    actionButtons={actionButtons}
                    clickOnAction={clickOnAction}
                    toggleForm={toggleForm}
                    pageName={"Activity Type"}
                    // tableDataList={mockCountryData}
                    showAddButton={props.permission?.add}
                    //  showColumn={true}
                    permission={props.permission}
                    // height="h-[calc(100vh-350px)]"
                />
            </div>
            {props.showActivityModal && (
                <div
                    id="my_modal_location"
                    className="modal modal-open"
                //   ref={showInvModalRef}
                >
                    <div className="modal-box max-w-2xl">
                        <ItemActivityForm
                            data={modelData}
                            isView={isView}
                            isEdit={isEdit}
                            onClose={showActivityCloseModal}
                            toggleForm={toggleForm}
                            showActivityCloseModal={showActivityCloseModal}
                            setRefreshKey={setRefreshKey}
                        />
                    </div>
                </div>
            )}
        </>
    )
}
