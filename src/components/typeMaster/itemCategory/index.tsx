import DataGrid from '@/components/commonGrid/DataGrid';
import api from '@/utils/api';
import { pageTypes } from '@/utils/constants';
import { handleServerError, toastAlert } from '@/utils/helpers';
import React, { useEffect, useState } from 'react'
import { RiDeleteBinLine, RiEdit2Line } from 'react-icons/ri';
import { RxEyeOpen } from 'react-icons/rx';
import ItemCategoryForm from './itemCategoryForm';

export default function ItemCategory(props: any) {
    const [refreshKey, setRefreshKey] = useState(0);
    const [categoryData, setCategoryData] = useState<any>();
    const [modelData, setModelData] = useState<any>();
    const [pageType, setpageType] = useState<pageTypes>("list");
    // const [showCategoryModal, setShowCategoryModal] = useState(false);
    const [isView, setIsView] = useState<boolean>(false);
    const [isEdit, setIsEdit] = useState<boolean>(false);


    const showCategoryOpenModal = () => {props.setShowCategoryModal(true);}
    const showCategoryCloseModal = () => {
        setModelData(null);
        setIsView(false);
        setIsEdit(false);
        props.setShowCategoryModal(false);
    };

    const endPoint = `/item-category/getAllItemCategory`;
    const categoryHeader = [
        {
            name: "Activity Type",
            fieldName: "ActivityType.ActivityTypeName",
            sorting: true,
            filter: true,
            type: "text",
            show: true,
            width: "auto",
        },
        {
            name: "Item Category",
            fieldName: "itemCategoryName",
            sorting: true,
            filter: true,
            type: "text",
            show: true,
            width: "auto",
        },

        {
            name: "After how many days it expires",
            fieldName: "expirydays",
            sorting: true,
            filter: true,
            type: "text",
            show: true,
            width: "auto",
            // formatter: (data: any) => (
            //     <span>
            //         {data["role.roleName"] || "--"}
            //     </span>
            // ),
        },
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
            showCategoryOpenModal();
        } else if (action === "Edit") {
            setModelData(data);
            setIsView(false);
            setIsEdit(true);
            showCategoryOpenModal();
        } else if (action === "Add") {
            // Reset all states when adding new item
            setModelData(null);
            setIsView(false);
            setIsEdit(false);
            showCategoryOpenModal();
        } else if (action === "Delete") {
            try {
                if (data.id) {
                    const apiRes = await api.delete(`/item-category/deleteItemCategory/${data.id}`);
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
            setModelData(null);
            setIsView(false);
            setIsEdit(false);
            showCategoryOpenModal();
        } else if (formType === "list") {
            setModelData(null);
            setIsView(false);
            setIsEdit(false);
            showCategoryCloseModal();
        }
        setpageType(formType);
    };
    return (
        <>
            <div>
                <DataGrid
                    refreshKey={refreshKey}
                    headerList={categoryHeader}
                    apiEndPoint={endPoint}
                    actionButtons={actionButtons}
                    clickOnAction={clickOnAction}
                    toggleForm={toggleForm}
                    pageName={"Item Category"}
                    // tableDataList={mockCountryData}
                    //  showColumn={true}
                    // showAddButton={false}
                    permission={props.permission}
                    showAddButton={props.permission?.add}
                    // height="h-[calc(100vh-350px)]"
                />
            </div>
            {props.showCategoryModal && (
                <div
                    id="my_modal_location"
                    className="modal modal-open"
                //   ref={showInvModalRef}
                >
                    <div className="modal-box max-w-2xl">
                        <ItemCategoryForm
                            data={modelData}
                            isView={isView}
                            isEdit={isEdit}
                            onClose={showCategoryCloseModal}
                            toggleForm={toggleForm}
                            showCategoryCloseModal={showCategoryCloseModal}
                            setRefreshKey={setRefreshKey}
                            
                        />
                    </div>
                </div>
            )}
        </>
    )
}
