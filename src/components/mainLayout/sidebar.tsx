"use client";

import { removeCookieToken } from "@/services/cookieStorageService";
import { getLsUser, removeLsUser } from "@/services/localStorageService";
import {
  FLAT_MENU,
  MENU_PREFIX,
  publicPathName,
  ROLE,
  TOKEN_PREFIX,
  USER_DATA,
} from "@/utils/constants";
import {
  getLS,
  handleServerError,
  remove_All_LS,
  removeLS,
} from "@/utils/helpers";
import { matchSorter } from "match-sorter";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import React, { Fragment, useEffect, useState } from "react";
import * as BiIcons from "react-icons/bi";
import * as BsIcons from "react-icons/bs";
import * as FaIcons from "react-icons/fa";
import * as FiIcons from "react-icons/fi";
import * as GiIcons from "react-icons/gi";
import * as HiIcons from "react-icons/hi";
import * as Io5Icons from "react-icons/io5";
import * as MdIcons from "react-icons/md";
import * as GoIcons from "react-icons/go";
import * as AiIcons from "react-icons/ai";
import * as LiaIcons from "react-icons/lia";
import * as GrIcons from "react-icons/gr";
import * as TbIcons from "react-icons/tb";
import * as CgIcons from "react-icons/cg";
import * as PiIcons from "react-icons/pi";
import * as SlIcons from "react-icons/sl";
import * as RiIcons from "react-icons/ri";
import * as CiIcons from "react-icons/ci";
import * as IoIcons from "react-icons/io";

import Logo from "./Logo";
import { HiOutlineBars3CenterLeft } from "react-icons/hi2";

let sidebarMenuList = [
  {
    id: 1,
    title: "Dashboard",
    icon: "BiGridAlt",
    link: "/",
    children: [],
  },
  {
    id: 2,
    title: "User Management",
    icon: "FiUsers",
    children: [
      {
        id: 21,
        title: "Role",
        icon: "FiUserCheck",
        link: "/user-management/role",
      },
      {
        id: 22,
        title: "Permissions",
        icon: "FiShield",
        link: "/user-management/permission",
      },
      {
        id: 23,
        title: "OB User",
        icon: "FiUser",
        link: "/user-management/user",
      },
    ],
  },
  {
    id: 3,
    title: "Location",
    icon: "FiMapPin",
    link: "/location-management",
    children: [],
  },
  {
    id: 4,
    title: "My Contributions",
    icon: "FiPackage",
    link: "/my-contribution",
    children: [],
  },
  {
    id: 5,
    title: "My Contributions",
    icon: "FiUser",
    link: "/my-contributions",
    children: [],
  },
  {
    id: 6,
    title: "Templates",
    icon: "FiFileText",
    link: "/templates",
    children: [],
  },
  //   {
  //   id: 4,
  //   title: "OB Catalogue",
  //   icon: "FiBook",
  //   children: [
  //     {
  //       id: 41,
  //       title: "OB Manufacturer",
  //       icon: "FiTool",
  //       link: "/catalouge/ob-manufacture",
  //     },
  //     {
  //       id: 42,
  //       title: "OB Product Type",
  //       icon: "FiPackage",
  //       link: "/catalouge/ob-product-type",
  //     },
  //     {
  //       id: 43,
  //       title: "OB Products",
  //       icon: "FiBox",
  //       link: "/catalouge/ob-products",
  //     },
  //     {
  //       id: 44,
  //       title: "Enquiries",
  //       icon: "FiMessageSquare",
  //       link: "/catalouge/enquiries",
  //     },
  //   ],
  // },
  // {
  //   id: 5,
  //   title: "Boat Owners",
  //   icon: "FiAnchor",
  //   link: "/boat-owners",
  //   children: [],
  // },
  // {
  //   id: 6,
  //   title: "Boat Operators",
  //   icon: "FiNavigation",
  //   link: "/boat-operators",
  //   children: [],
  // },
  // {
  //   id: 7,
  //   title: "Customers",
  //   icon: "FiUsers",
  //   link: "/customers",
  //   children: [],
  // },
  // {
  //   id: 8,
  //   title: "Payment",
  //   icon: "FiCreditCard",
  //   link: "/payments",
  //   children: [],
  // },
  // {
  //   id: 9,
  //   title: "Analytical Report",
  //   icon: "MdInsertChartOutlined",
  //   children: [
  //     {
  //       id: 91,
  //       title: "GST Report",
  //       icon: "FiFileText",
  //       link: "/analytics-reports/gst-report",
  //     },
  //     {
  //       id: 92,
  //       title: "Commission Report",
  //       icon: "FiPercent",
  //       link: "/analytics-reports/commission-report",
  //     },
  //     {
  //       id: 93,
  //       title: "Revenue Report",
  //       icon: "FiDollarSign",
  //       link: "/analytics-reports/revanue-report",
  //     },
  //   ],
  // },
];

export default function Sidebar({
  toggleSidebar,
  collapsed,
}: {
  toggleSidebar: () => void;
  collapsed: boolean;
}) {
  const router = useRouter();
  const pathname = usePathname();

  const [menuList, setMenuList] = useState([]);
  const [searchMenuList, setSearchMenuList] = useState([]);
  const [isMobileView, setIsMobileView] = useState<any>(false);
  const [openMenu, setOpenMenu] = useState<any>(false);
  const [searchMenu, setSearchMenu] = useState<any>();

  const [mainMenuList, setMainMenuList] = useState<any>(menuList);
  // const [mainMenuList, setMainMenuList] = useState<any>(sidebarMenuList);

  const user = getLsUser()?.user;

  // useEffect(() => {
  //   const handleResize = () => {
  //     setIsMobileView(window.innerWidth <= 768); // or 640
  //   };

  //   handleResize(); // set on load
  //   window.addEventListener("resize", handleResize);
  //   return () => window.removeEventListener("resize", handleResize);
  // }, []);

  useEffect(() => {
  const handleResize = () => {
    const isMobile = window.innerWidth <= 768;
    setIsMobileView(isMobile);
    // Collapse sidebar by default on mobile
    if (isMobile && !collapsed) {
      toggleSidebar();
    }
  };
  
  handleResize(); // set on load
  window.addEventListener("resize", handleResize);
  return () => window.removeEventListener("resize", handleResize);
}, []);

  useEffect(() => {
    getMenuList();
  }, []);

  useEffect(() => {
    setMainMenuList(menuList);
  }, [menuList]);

  const getMenuList = async () => {
    try {
      let menu = getLS(MENU_PREFIX);
      let flatMenu = getLS(FLAT_MENU);
      setMenuList(menu);
      setSearchMenuList(flatMenu);

      // Import and initialize menu service
      // const MenuService = await import("@/services/menuService");
      // MenuService.default.initializeMenu();

      // Small delay to ensure localStorage is updated
      // setTimeout(() => {
      //   let menu = getLS(MENU_PREFIX);
      //   let flatMenu = getLS(FLAT_MENU);
      //   setMenuList(menu || []);
      //   setSearchMenuList(flatMenu || []);
      // }, 100);
    } catch (error) {
      console.error("Error loading menu:", error);
      handleServerError(error);
    }
  };

  // useEffect(() => {
  //   setMainMenuList(menuList);
  // }, [menuList]);

  const handleChangeValue = (event: any) => {
    if (!event.target.value) {
      setMainMenuList(menuList);
      return;
    }

    let search = searchMenuList
      .filter((x: any) => x.link)
      .map((x: any) => {
        let { parentID, ...rest } = x;
        return { ...rest, children: [] };
      });
    setSearchMenu(search);
    let filteredMenu = matchSorter(search, event.target.value, {
      keys: ["title"],
    });
    setMainMenuList(filteredMenu);
  };

  const getIconComponent = (iconName: any) => {
    // Check both libraries for the icon

    return (
      GiIcons[iconName as keyof typeof GiIcons] ||
      MdIcons[iconName as keyof typeof MdIcons] ||
      HiIcons[iconName as keyof typeof HiIcons] ||
      FaIcons[iconName as keyof typeof FaIcons] ||
      Io5Icons[iconName as keyof typeof Io5Icons] ||
      FiIcons[iconName as keyof typeof FiIcons] ||
      BsIcons[iconName as keyof typeof BsIcons] ||
      BiIcons[iconName as keyof typeof BiIcons] ||
      GoIcons[iconName as keyof typeof GoIcons] ||
      AiIcons[iconName as keyof typeof AiIcons] ||
      LiaIcons[iconName as keyof typeof LiaIcons] ||
      GrIcons[iconName as keyof typeof GrIcons] ||
      TbIcons[iconName as keyof typeof TbIcons] ||
      CgIcons[iconName as keyof typeof CgIcons] ||
      PiIcons[iconName as keyof typeof PiIcons] ||
      SlIcons[iconName as keyof typeof SlIcons] ||
      RiIcons[iconName as keyof typeof RiIcons] ||
      CiIcons[iconName as keyof typeof CiIcons] ||
      IoIcons[iconName as keyof typeof IoIcons] ||
      null
    );
  };

  const DynamicIcon = ({ iconName }: any) => {
    const IconComponent = getIconComponent(iconName);

    if (!IconComponent) {
      return null; // Return null if the icon is not found
    }

    return (
      <IconComponent className="w-5 h-5" aria-hidden="true" color="primary" />
    );
  };

  return (
    <>
      <>
        {!openMenu && (
          <div
            className={`flex bg-cover bg-no-repeat bg-center ${
              collapsed
                ? "w-16 py-0 px-0"
                : "w-[250px] p-0 justify-start overflow-y-auto border-r border-gray-100 bg-white"
            } transition-all flex-col sticky top-0 z-10  h-screen`}
            style={{
              backgroundImage: `url(${publicPathName}/ringbg.png)`,
              backgroundSize: "300px",
              backgroundPosition: "-100px 130%",
            }}
          >
            {collapsed ? (
              <>
                {(user?.KYCStatus === "Approved" || user?.roleId === ROLE.SUPER_ADMIN || user?.roleId === ROLE.ADMIN) && (
                  <div className="text-left" onClick={toggleSidebar}>
                    <HiOutlineBars3CenterLeft
                      color="primary"
                      className="cursor-pointer p-3 w-12 h-12 "
                    />
                  </div>
                )}
              </>
            ) : (
              <div className="flex justify-between">
                <div className="cursor-pointer p-3 w-60 h-16 bg-white">
                  <Link href="/">
                    <Logo link={`${publicPathName}/logoT.png`} />
                  </Link>
                </div>
                {(user?.KYCStatus === "Approved" || user?.roleId === ROLE.SUPER_ADMIN || user?.roleId === ROLE.ADMIN) && (
                  <div className="text-left" onClick={toggleSidebar}>
                    <HiOutlineBars3CenterLeft
                      color="primary"
                      className="cursor-pointer p-3 w-12 h-12 "
                    />
                  </div>
                )}
              </div>
            )}

            <div
              onMouseEnter={() => (collapsed ? setOpenMenu(true) : undefined)} // hover in -> expand
              onMouseLeave={() => (collapsed ? setOpenMenu(false) : undefined)} // hover out -> collapse
            >
              <ul className="menu mt-3 w-full flex flex-col gap-1 text-base font-semibold">
                {mainMenuList?.length > 0 &&
                  mainMenuList.map((item: any, index: number) => (
                    <Fragment key={`item-${index}`}>
                      <li className="group">
                        {item.children && item.children.length > 0 ? (
                          <details>
                            <summary
                              className={`cursor-pointer py-3 ${
                                collapsed ? "after:absolute after:right-1" : ""
                              }`}
                            >
                              <div className="flex gap-2 items-center">
                                <DynamicIcon iconName={item.icon} />
                                {!collapsed ? (
                                  <span className="text-sm  text-nowrap">
                                    {item.title}
                                  </span>
                                ) : (
                                  <span className="invisible group-hover:visible absolute left-16 bg-gray-800  px-2 py-1 rounded text-sm whitespace-nowrap z-10">
                                    {item.title}
                                  </span>
                                )}
                              </div>
                            </summary>
                            <ul className={`${collapsed ? "ms-0 ps-0" : ""}`}>
                              {item.children.map(
                                (subItem: any, subIndex: number) => (
                                  <li key={`subItem-${subIndex}`}>
                                    <Link
                                      href={subItem.link || "/"}
                                      className={`${
                                        pathname === subItem.link
                                          ? `activePage py-3 block text-primary`
                                          : `py-3 block`
                                      }`}
                                    >
                                      <div
                                        className={`flex gap-4 ${
                                          collapsed ? "justify-center" : ""
                                        }`}
                                        onClick={
                                          isMobileView
                                            ? toggleSidebar
                                            : undefined
                                        }
                                      >
                                        <DynamicIcon iconName={subItem.icon} />
                                        {!collapsed ? (
                                          <span className="text-sm ">
                                            {subItem.title}
                                          </span>
                                        ) : (
                                          <span className="invisible group-hover:visible absolute left-16 bg-gray-800  px-2 py-1 rounded text-sm whitespace-nowrap z-10">
                                            {subItem.title}
                                          </span>
                                        )}
                                      </div>
                                    </Link>
                                  </li>
                                )
                              )}
                            </ul>
                          </details>
                        ) : (
                          <Link
                            href={item.link || "/"}
                            className={`${
                              pathname === item.link
                                ? `activePage py-3 block text-primary`
                                : `py-3 block`
                            }`}
                          >
                            <div
                              className={`flex gap-2 items-center ${
                                collapsed ? "justify-center" : ""
                              }`}
                              onClick={isMobileView ? toggleSidebar : undefined}
                            >
                              <DynamicIcon iconName={item.icon} />
                              {!collapsed ? (
                                <span className="text-sm ">{item.title}</span>
                              ) : (
                                <span className="invisible group-hover:visible absolute left-16  px-2 py-1 rounded text-sm whitespace-nowrap z-10">
                                  {item.title}
                                </span>
                              )}
                            </div>
                          </Link>
                        )}
                      </li>
                      <div className="my-0 h-[1px] w-full bg-gradient-to-r from-white/0 via-white/30 to-white/0"></div>
                    </Fragment>
                  ))}
              </ul>
            </div>
          </div>
        )}

        {openMenu && collapsed && (
          <div
            className="p-0 w-64 bg-pageBackground absolute top-0 left-0 z-50 overflow-y-auto h-screen  bg-cover bg-no-repeat bg-center"
            style={{
              backgroundImage: `url(${publicPathName}/ringbg.png)`,
              backgroundSize: "300px",
              backgroundPosition: "-100px 130%",
            }}
            onMouseEnter={() => setOpenMenu(true)} // hover in -> expand
            onMouseLeave={() => setOpenMenu(false)} // hover out -> collapse
          >
            <div className="flex justify-between">
              <div className="cursor-pointer p-3 w-60 h-16">
                <Link href="/">
                  <Logo link={`${publicPathName}/logoT.png`} />
                </Link>
              </div>
              <div className="text-left sticky top-0 z-10 bg-pageBackground">
                <HiOutlineBars3CenterLeft
                  color="primary"
                  className="cursor-pointer p-3 w-12 h-12"
                />
              </div>
            </div>
            <ul className="menu mt-3 w-full flex flex-col gap-1 text-base font-semibold">
              {mainMenuList?.length > 0 &&
                mainMenuList.map((item: any, index: number) => (
                  <Fragment key={`item-${index}`}>
                    <li className="group">
                      {item.children && item.children.length > 0 ? (
                        <details>
                          <summary
                            className={`cursor-pointer py-3 ${
                              collapsed ? "after:absolute after:right-1" : ""
                            }`}
                          >
                            <div className="flex gap-2 items-center">
                              <DynamicIcon iconName={item.icon} />
                              <span className="text-sm  text-nowrap">
                                {item.title}
                              </span>
                            </div>
                          </summary>
                          <ul className={`${collapsed ? "ms-0 ps-0" : ""}`}>
                            {item.children.map(
                              (subItem: any, subIndex: number) => (
                                <li key={`subItem-${subIndex}`}>
                                  <Link
                                    href={subItem.link || "/"}
                                    className={`${
                                      pathname === subItem.link
                                        ? `activePage py-3 block text-primary`
                                        : `py-3 block`
                                    }`}
                                  >
                                    <div
                                      className={`flex gap-4 ${
                                        collapsed ? "justify-start" : ""
                                      }`}
                                      onClick={
                                        isMobileView ? toggleSidebar : undefined
                                      }
                                    >
                                      <DynamicIcon iconName={subItem.icon} />
                                      <span className="text-sm ">
                                        {subItem.title}
                                      </span>
                                    </div>
                                  </Link>
                                </li>
                              )
                            )}
                          </ul>
                        </details>
                      ) : (
                        <Link
                          href={item.link || "/"}
                          className={`${
                            pathname === item.link
                              ? `activePage py-3 block text-primary`
                              : `py-3 block`
                          }`}
                        >
                          <div
                            className={`flex gap-2 items-center ${
                              collapsed ? "justify-start" : ""
                            }`}
                            onClick={isMobileView ? toggleSidebar : undefined}
                          >
                            <DynamicIcon iconName={item.icon} />
                            <span className="text-sm ">{item.title}</span>
                          </div>
                        </Link>
                      )}
                    </li>
                    <div className="my-0 h-[1px] w-full bg-gradient-to-r from-white/0 via-white/30 to-white/0"></div>
                  </Fragment>
                ))}
            </ul>
          </div>
        )}
      </>
    </>
  );
}
