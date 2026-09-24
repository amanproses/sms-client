"use client";

import React, { useState } from "react";
import { GoBell } from "react-icons/go";
import { IoCheckmarkDone } from "react-icons/io5";
import { MdDelete } from "react-icons/md";
import Link from "next/link";
import CustomButton from "@/commonUI/Button";
import CustomText from "@/commonUI/Text";
import api from "@/utils/api";
import { getLsUser } from "@/services/localStorageService";

// Static notification data
const Notifications: any[] = [
  {
    id: "1",
    title: "New Equipment Request",
    isRead: false,
    createdAt: "12th May 2025 PM by 02:25",
  },
  {
    id: "2",
    title: "Kartik Patel donated to Rajan",
    isRead: false,
    createdAt: "12th May 2025 PM by 02:25",
  },
  {
    id: "3",
    title: "Rajan donated to Kartik Patel",
    isRead: true,
    createdAt: "12th May 2025 PM by 02:25",
  },
  {
    id: "4",
    title: "xyz donated to abc",
    isRead: true,
    createdAt: "12th May 2025 PM by 02:25",
  },
  {
    id: "5",
    title: "abc donated to xyz",
    isRead: false,
    createdAt: "12th May 2025 PM by 02:25",
  },
];

const NotificationDropdown: any = ({
  isOpen,
  onClose,
  notifications,
  isLoading,
  handleSingleNotification,
  handleReadAllNotification,
}: any) => {


  if (!isOpen) return null;


  return (
    <div className="absolute top-full right-0 mt-2 w-80 sm:w-90 bg-white rounded-lg shadow-lg border border-stroke-color z-100">
      {/* Header */}
      <div className="p-2 border-b border-stroke-color">
        <div className="flex items-center justify-between">
          <CustomText className="font-semibold text-gray-800 flex items-center gap-2">
            Notifications
          </CustomText>
          <CustomButton className="btn-sm" label="Clear All" onClick={onClose} />
        </div>
      </div>

      {/* Notifications List */}
      <div className="max-h-90 overflow-y-auto">
        {notifications?.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            <GoBell className="w-12 h-12 mx-auto mb-2 opacity-50" />
            <CustomText>No notifications</CustomText>
          </div>
        ) : (
          <div className="divide-y divide-stroke-color">
            {notifications?.map((notification: any) => (
              <div
                key={notification?.id}
                className={`px-3 py-2 hover:bg-gray-50 transition-colors `}
              >
                <div className="flex justify-between items-start gap-3">
                  <div className="flex-1 min-w-0">
                    <div className="flex gap-2 mb-1">
                      {!notification?.isRead && (
                        <span className="w-3 h-3 aspect-square bg-green-500 rounded-full mt-1"></span>
                      )}
                      <div>
                      <CustomText className="font-medium text-sm text-gray-900 mb-1">
                        {notification?.title}
                      </CustomText>
                    <CustomText className="text-xs text-gray-400">
                      {/* {notification?.createdAt} */}
                      {notification?.createdAt
                        ? new Date(notification.createdAt)
                            .toLocaleDateString("en-GB", {
                              day: "2-digit",
                              month: "short",
                              year: "numeric",
                            })
                            .replace(/ /g, "-")
                        : "--"}
                    </CustomText>
                    </div>
                    </div>

                  </div>
                  <div>
                    <div
                      className="text-error cursor-pointer"
                      data-tip="Delete"
                      onClick={() => handleSingleNotification(notification.id)}
                    >
                      <MdDelete size={20} />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="p-2 border-t rounded-b-lg border-stroke-color bg-gray-50">
        <CustomButton
          label="Read All Notifications"
          className="w-full btn-sm"
          onClick={handleReadAllNotification}
        />
      </div>
    </div>
  );
};

export default NotificationDropdown;
