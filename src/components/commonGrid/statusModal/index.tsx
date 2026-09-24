"use client";

import React from "react";
import * as yup from "yup";
import { getDealColor, getDealColorBadge, getStatusBadgeColor, handleServerError, toastAlert } from "@/utils/helpers";
import CustomText from "@/commonUI/Text";
import { RxCross2 } from "react-icons/rx";

type StatusModalProps = {
    showCloseModal: () => void;
};

const itemStatuses = [
    {
        label: "Draft",
        description: "The item is not published yet and only you can see it.",
    },
    {
        label: "Available",
        description: "The item is published and open for requests.",
    },
    {
        label: "Reserved",
        description: "The item is reserved for a requester.",
    },
    {
        label: "Claimed",
        description: "The item has been taken/collected and is no longer available.",
    },
    {
        label: "Withdrawn",
        description: "The item has been removed by the contributor and is not available anymore.",
    },
    {
        label: "Expired",
        description: "The listing validity is over and the item is no longer available.",
    },
];

const draftStatuses = [
    {
        label: "Requested",
        description: "Your request has been sent and is awaiting approval.",
    },
    {
        label: "Accepted",
        description: "The contributor has accepted your request.",
    },
    {
        label: "Cancelled",
        description: "The deal has been cancelled by you or the contributor.",
    },
    {
        label: "Declined",
        description: "The contributor has rejected your request.",
    },
    {
        label: "Claimed",
        description: "The item has been successfully claimed and the deal is completed.",
    },
];

function StatusModal({
    showCloseModal,
}: StatusModalProps) {
   



    return (
        <>
            <div className="modal-box max-w-6xl">
                <div className="modalHeader sticky top-0">
                    <CustomText className="modalTitle">
                       Status Info
                    </CustomText>
                    <button onClick={() => showCloseModal()} className="closeBtn">
                        <RxCross2 className="w-5 h-5" />
                    </button>
                </div>
                <div className="grid grid-cols-2 gap-5 p-5 bg-gray-50">
                <div className="card bg-base-100 shadow-sm">
                    <div className="card-body p-4 ">
                        <div className="flex justify-between">
                            <h2 className="text-xl font-bold">Item Status</h2>
                        </div>

                        <ul className="flex flex-col gap-0 text-xs ">
                            {itemStatuses.map((status, index) => (
                                <li key={index} className="border-b border-gray-300 py-2 flex gap-2 flex-col">
                                    <span className={`badge badge-sm text-white p-3 rounded-sm ${getStatusBadgeColor(status.label)} `}>
                                        {status.label}
                                    </span>{" "}
                                    – {status.description}
                                </li>
                            ))}
                        </ul>
                    </div>
                    </div>
                    
                <div className="card bg-base-100 shadow-sm">
                    <div className="card-body p-4 ">
                        <div className="flex justify-between">
                            <h2 className="text-xl font-bold">Deal Status</h2>
                        </div>

                        <ul className="flex flex-col gap-2 text-xs">
                            {draftStatuses.map((status, index) => (
                                <li key={index} className="border-b border-gray-300 py-2 flex gap-2 flex-col">
                                    <span className={`badge badge-sm text-white p-3 rounded-sm ${getDealColorBadge(status.label)} `}>
                                        {status.label}
                                    </span>{" "}
                                    – {status.description}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
                </div>
            </div>
        </>
    );
}

export default StatusModal;
