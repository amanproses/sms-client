"use client";

import { useEffect, useRef, useState } from "react";

import CustomText from "@/commonUI/Text";
import { removeCookieToken } from "@/services/cookieStorageService";
import { getLsUser, removeLsUser } from "@/services/localStorageService";
import SocketService from "@/services/socketService";
import api from "@/utils/api";
import {
  FLAT_MENU,
  MENU_PREFIX,
  NOTIFICATION_COUNT,
  TOKEN_PREFIX,
  USER_DATA
} from "@/utils/constants";
import {
  getLS,
  handleServerError,
  removeLS,
  remove_All_LS,
  setLS,
} from "@/utils/helpers";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  FaInfoCircle,
  FaRegUser,
  FaRegUserCircle,
  FaUserCircle
} from "react-icons/fa";
import { GoBell } from "react-icons/go";
import { HiOutlineBars3CenterLeft } from "react-icons/hi2";
import { MdCancel } from "react-icons/md";
import { RiLockPasswordLine, RiLogoutBoxLine } from "react-icons/ri";
import HeaderArea from "../moduleUi/headerArea";
import NotificationDropdown from "../notifications/NotificationDropdown";
import { BiBell } from "react-icons/bi";

const Header = ({
  toggleSidebar,
  title,
  collapsed,
  userData,
}: {
  toggleSidebar: () => void;
  title: any;
  collapsed: any;
  userData: any;
}) => {
  const router = useRouter();

  const [notificationOpen, setNotificationOpen] = useState(false);
  const [notifications, setNotifications] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const notificationRef = useRef<HTMLDivElement>(null);
  const [socketService] = useState(() => SocketService.getInstance());
  const [unreadCount, setUnreadCount] = useState(0);
  const [showNotificationPopup, setShowNotificationPopup] = useState(false);
  const [notificationPopupList, setNotificationPopupList] = useState<any[]>([]);

  const [open, setOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const user = getLsUser()?.user;
  const [isConnected, setIsConnected] = useState(false);

  useEffect(() => {
    let notificationCount = getLS(NOTIFICATION_COUNT);
    setUnreadCount(notificationCount || 0);
    // if (pathname === "/") {
    getAllNotificationPopupList();
    // }
  }, []);

  useEffect(() => {
    if (!user?.id) return;

    socketService.connect(user.id);
    socketService.joinRoom(user.id);

    socketService.onReconnect(() => {
      // console.log("🔁 Reconnected — fetching missed notifications");
      socketService.joinRoom(user.id);
      getAllNotificationPopupList(); // refresh unseen ones
    });

    const handleIncomingNotification = (data: any) => {
      // console.log("🔔 Received:", data);
      setNotifications((prev) => [data, ...prev]);
      // setUnreadCount((prev) => prev + 1);
      setUnreadCount((prev) => {
        const newCount = (prev || 0) + 1;
        setLS(NOTIFICATION_COUNT, newCount);
        return newCount;
      });

      setNotificationPopupList((prev) => [data, ...prev]);
      setShowNotificationPopup(true);
    };

    // Auto-hide popup after 5 seconds (optional)
    // setTimeout(() => {
    //   setNotificationPopupList((prev) => prev.slice(0, -1));
    // }, 5000);

    socketService.offNotification(handleIncomingNotification);
    socketService.onNotification(handleIncomingNotification);

    const checkConnection = setInterval(() => {
      setIsConnected(socketService.isConnected());
    }, 1000);

    return () => {
      clearInterval(checkConnection);
      socketService.offNotification(handleIncomingNotification);
      // socketService.disconnect();
    };
  }, [user?.id]);

  const fetchNotifications = async () => {
    try {
      const response = await api.get(
        `/notification/getAllNotification/${user.id}`
      );
      if (response.data.data) {
        setNotifications(response.data.data.getAllNotification);
        setUnreadCount(response.data.data.unreadCount);
        setLS(NOTIFICATION_COUNT, response.data.data.unreadCount || 0);
      }
    } catch (error) {
      handleServerError(error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleNotificationClick = () => {
    setNotificationOpen(!notificationOpen);
    if (!notificationOpen) {
      fetchNotifications();
    }
  };

  const getAllNotificationPopupList = async () => {
    try {
      const response = await api.put(
        `/notification/getAllPopUpNotification/${user.id}`
      );
      if (response.data.data) {
        if (response.data.data.length > 0) {
          setShowNotificationPopup(true);
        }
        setNotificationPopupList(response.data.data);
      }
    } catch (error) {
      handleServerError(error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
      if (
        notificationRef.current &&
        !notificationRef.current.contains(event.target as Node)
      ) {
        setNotificationOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = async () => {
    removeLsUser();
    removeCookieToken();
    removeLS(TOKEN_PREFIX);
    removeLS(MENU_PREFIX);
    removeLS(FLAT_MENU);
    removeLS(USER_DATA);
    removeLS(NOTIFICATION_COUNT);
    remove_All_LS();
    socketService.disconnect();

    router.push("/login");
  };

  const handleClosePopup = async (id: number) => {
    try {
      const updatedList = notificationPopupList.filter((n) => n.id !== id);
      const updatedNotiList = notifications.filter((n) => n.id !== id);
      setNotificationPopupList(updatedList);
      setNotifications(updatedNotiList);
      if (updatedList.length === 0) setShowNotificationPopup(false);

      await api.put(`/notification/clearNewNotification/${id}`);
    } catch (error) {
      handleServerError(error);
    }
  };

  const handleSingleNotification = async (id: number) => {
    try {
      let res = await api.put(`/notification/readNotificationByID/${id}`);
      // if (res.data) {
        setUnreadCount(res.data.data.unreadCount);
        setLS(NOTIFICATION_COUNT, res.data.data.unreadCount || 0);
        fetchNotifications();
      // }
    } catch (error) {
      handleServerError(error);
    }
  };

  const handleClearAllNotification = async () => {
    try {
      let res = await api.put(`/notification/clearAllNotification/${user.id}`);
      if (res.data.data) {
        fetchNotifications();
        // setNotificationOpen(false);
      }
    } catch (error) {
      handleServerError(error);
    }
  };

  const handleReadAllNotification = async () => {
    try {
      let res = await api.put(`/notification/readAllNotification/${user.id}`);
      if (res.data.data) {
        fetchNotifications();
        // setNotificationOpen(false);
      }
    } catch (error) {
      handleServerError(error);
    }
  };

  return (
    <>
      <div className={`navbar p-0 md:px-5 sticky top-0 z-20 bg-white  flex justify-between gap-4 `}>
        <div className="flex items-center gap-4">
          <div
            onClick={toggleSidebar}
            className="lg:hidden cursor-pointer w-12 h-12 flex justify-center items-center"
          >
            <HiOutlineBars3CenterLeft className="cursor-pointer w-8 h-8" />
          </div>
          <HeaderArea title={title} user={user}  collapsed={collapsed} />
        </div>

        <div className="flex items-center gap-1 lg:gap-3">
          <div className="hidden sm:block">
            <CustomText className="font-medium ">
              {user ? user.email : ""}
            </CustomText>
          </div>
          <div className="relative" ref={notificationRef}>
            <div
              // data-tip="Notifications"
              className="tooltip indicator tooltip-bottom relative cursor-pointer p-2 rounded-3xl border-0 border-secondary/10 bg-mainbackground hover:bg-gray-100 transition-colors"
              onClick={handleNotificationClick}
            >
              {/* <div className="absolute right-2 top-1 inline-grid *:[grid-area:1/1]">
              <div className="status status-error animate-ping"></div>
              <div className="status status-error"></div>
            </div> */}
              <span className="animate-bounce indicator-item bg-red-500 text-white font-semibold badge rounded-full  badge-xs mt-1">
                {unreadCount}
              </span>
              <BiBell className="w-4 h-4 md:w-6 md:h-6" />
            </div>

            <NotificationDropdown
              isOpen={notificationOpen}
              onClose={handleClearAllNotification}
              notifications={notifications}
              isLoading={isLoading}
              handleSingleNotification={handleSingleNotification}
              handleReadAllNotification={handleReadAllNotification}
            />

            {showNotificationPopup && (
              <div className="fixed right-4 top-16 z-50 w-96 max-h-[calc(100vh-60px)] overflow-y-auto p-1 bg-gray-100 rounded-lg shadow-lg">
                <ul className="flex flex-col gap-1">
                  {notificationPopupList.map((notification) => (
                    <li
                      key={notification.id}
                      className="flex items-center justify-between gap-3 p-2 px-3 bg-white rounded-lg border border-gray-200 cursor-pointer"
                    >
                      <div className="flex items-center gap-3 flex-1">
                        <FaInfoCircle
                          className="text-secondary shrink-0"
                          size={22}
                        />
                        <div>
                          <h4 className="font-medium text-sm text-gray-800">
                            {notification.title}
                          </h4>
                          <p className="text-xs text-gray-600">
                            {notification.description}
                          </p>
                        </div>
                      </div>

                      <div
                        onClick={() => handleClosePopup(notification.id)}
                        className="text-gray-400 hover:text-gray-600 cursor-pointer"
                      >
                        <MdCancel size={20} />
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
          <div className="relative" ref={dropdownRef}>
            <div
              role="button"
              onClick={() => setOpen((prev) => !prev)}
              className="btn h-8.5 sm:h-auto cursor-pointer p-2 rounded-3xl border-0 border-secondary/10"
            >
              <FaRegUser className="w-4 h-4 md:w-6 md:h-6" />
            </div>

            {open && (
              <ul className="dropdown-content menu  absolute top-full right-0 z-100 mt-2 w-52 p-2 bg-base-100 shadow rounded-box">
                {/* {userData?.roleId !== 1 && userData?.roleId !== 2 && ( */}
                  <li>
                    <Link
                      href="/profile"
                      className="flex justify-start items-center w-full"
                    >
                     <FaRegUserCircle  className="text-[18px]" />
                      <span>Profile</span>
                    </Link>
                  </li>
                {/* )} */}

                <li>
                  <Link
                    href="/change-password"
                    className="flex justify-start items-center w-full"
                  >
                    <RiLockPasswordLine className="text-[18px]" />
                    <span>Change Password</span>
                  </Link>
                </li>
                <li>
                  <button
                    onClick={handleLogout}
                    className="flex justify-start items-center w-full text-red-600"
                  >
                    <RiLogoutBoxLine className="text-[18px]" />
                    <span>Logout</span>
                  </button>
                </li>
              </ul>
            )}
          </div>
          {/* <div className="dropdown dropdown-end">
            <div  role="button" className="btn m-1 cursor-pointer p-2 rounded-lg border border-secondary/10 shadow-[3px_3px_5px_rgba(0,0,0,0.1),-3px_-3px_5px_rgba(255,255,255,0.7)]"><FaRegUser className="w-4 h-4 md:w-6 md:h-6" /></div>
            <ul  className="dropdown-content menu bg-base-100 rounded-box z-[100] w-52 p-2 shadow-sm">
              <li><a>Profile</a></li>
              <li><a>Change Password</a></li>
              <li><a>Logout</a></li>
            </ul>
          </div> */}
          {/* <div>User</div> */}
          {/* <div className="hidden lg:block">
            <CustomText>{email}</CustomText>
          </div> */}
        </div>
      </div>
    </>
  );
};

export default Header;
