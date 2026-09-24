"use client";

import React, { useState, useEffect } from "react";
import { GoBell } from "react-icons/go";
import { IoCheckmarkDone } from "react-icons/io5";
import { MdDelete } from "react-icons/md";
import Link from "next/link";
import Modal from "@/commonUI/Modal";
import CustomButton from "@/commonUI/Button";
import CustomText from "@/commonUI/Text";
import api from "@/utils/api";
import { handleServerError } from "@/utils/helpers";

interface Notification {
  id: string;
  title: string;
  message: string;
  type: "info" | "success" | "warning" | "error";
  isRead: boolean;
  createdAt: string;
}

interface NotificationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const NotificationModal: React.FC<NotificationModalProps> = ({ isOpen, onClose }) => {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isOpen) {
      fetchRecentNotifications();
    }
  }, [isOpen]);

  const fetchRecentNotifications = async () => {
    try {
      setLoading(true);
      const response = await api.get("/notifications?limit=5");
      setNotifications(response.data?.data || []);
    } catch (error) {
      handleServerError(error);
    } finally {
      setLoading(false);
    }
  };

  const markAsRead = async (id: string) => {
    try {
      await api.patch(`/notifications/${id}/read`);
      setNotifications(prev => 
        prev.map(notif => 
          notif.id === id ? { ...notif, isRead: true } : notif
        )
      );
    } catch (error) {
      handleServerError(error);
    }
  };

  const deleteNotification = async (id: string) => {
    try {
      await api.delete(`/notifications/${id}`);
      setNotifications(prev => prev.filter(notif => notif.id !== id));
    } catch (error) {
      handleServerError(error);
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case "success": return "text-success";
      case "warning": return "text-warning";
      case "error": return "text-error";
      default: return "text-info";
    }
  };

  const getTypeBadge = (type: string) => {
    switch (type) {
      case "success": return "badge-success";
      case "warning": return "badge-warning";
      case "error": return "badge-error";
      default: return "badge-info";
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
     
      warning=""
      showCloseButton={true}
    >
      <div className="space-y-4">
        {loading ? (
          <div className="flex justify-center py-8">
            <span className="loading loading-spinner loading-lg"></span>
          </div>
        ) : notifications.length === 0 ? (
          <div className="text-center py-8">
            <GoBell className="w-16 h-16 mx-auto mb-4 text-gray-300" />
            <CustomText className="text-gray-500 text-lg">No notifications</CustomText>
            <CustomText className="text-gray-400 text-sm mt-2">
              You're all caught up!
            </CustomText>
          </div>
        ) : (
          <div className="max-h-96 overflow-y-auto space-y-3">
            {notifications.map((notification) => (
              <div
                key={notification.id}
                className={`p-4 rounded-lg border transition-all duration-200 ${
                  !notification.isRead 
                    ? "bg-primary/5 border-primary/20 shadow-sm" 
                    : "bg-gray-50 border-gray-200"
                }`}
              >
                <div className="flex justify-between items-start gap-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span className={`badge badge-sm ${getTypeBadge(notification.type)}`}>
                        {notification.type}
                      </span>
                      {!notification.isRead && (
                        <span className="badge badge-primary badge-xs">New</span>
                      )}
                    </div>
                    <CustomText className="font-semibold text-sm mb-1">
                      {notification.title}
                    </CustomText>
                    <CustomText className="text-xs text-gray-600 mb-2 line-clamp-2">
                      {notification.message}
                    </CustomText>
                    <CustomText className="text-xs text-gray-400">
                      {new Date(notification.createdAt).toLocaleString()}
                    </CustomText>
                  </div>
                  <div className="flex flex-col gap-1">
                    {!notification.isRead && (
                      <button
                        className="btn btn-xs btn-ghost tooltip tooltip-left"
                        data-tip="Mark as read"
                        onClick={() => markAsRead(notification.id)}
                      >
                        <IoCheckmarkDone className="w-3 h-3" />
                      </button>
                    )}
                    <button
                      className="btn btn-xs btn-ghost text-error tooltip tooltip-left"
                      data-tip="Delete"
                      onClick={() => deleteNotification(notification.id)}
                    >
                      <MdDelete className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        
      </div>
    </Modal>
  );
};

export default NotificationModal;