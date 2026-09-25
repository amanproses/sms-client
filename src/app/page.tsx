"use client";

import Dashboard from "@/components/dashBoard";
import Header from "@/components/mainLayout/header";
import Sidebar from "@/components/mainLayout/sidebar";
import { usePageTitle } from "@/context/pageTitleContext";
import { getLsUser } from "@/services/localStorageService";
import { publicPathName, ROLE } from "@/utils/constants";
import { useEffect, useState } from "react";

export default function Home() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const { title } = usePageTitle(); // get title from context

  const toggleSidebar = () => {
    setSidebarCollapsed(!sidebarCollapsed);
  };

  const user = getLsUser()?.user;

  useEffect(() => {
    const prefersDark = window.matchMedia(
      "(prefers-color-scheme: dark)",
    ).matches;
    if (prefersDark) {
      document.documentElement.setAttribute("data-theme", "dark");
    } else {
      document.documentElement.setAttribute("data-theme", "light");
    }
  }, []);

  return (
    <>
      <div className="flex h-screen w-screen bg-white" data-theme="light">
        {/* for web */}
        {(user?.roleId === ROLE.SUPER_ADMIN ||
          user?.roleId === ROLE.ADMIN ||
          user?.KYCStatus === "Approved") && (
          <>
            <div
              className={`hidden lg:block transition-all duration-300 ease-in-out ${
                sidebarCollapsed ? "w-16" : "w-[250px]"
              }`}
            >
              <Sidebar
                toggleSidebar={toggleSidebar}
                collapsed={sidebarCollapsed}
              />
            </div>
            {/* for mobile */}
            <div
              className={`fixed z-50 top-0 h-screen bg-white lg:hidden transition-all duration-300 ease-in-out ${
                sidebarCollapsed ? "-left-full" : "left-0 w-[250px]"
              }`}
            >
              <Sidebar
                toggleSidebar={toggleSidebar}
                collapsed={sidebarCollapsed}
              />
            </div>
          </>
        )}

        {/* <main className="flex-1 overflow-y-auto xl:px-0 bg-pageBackground rounded-l-3xl min-h-[calc(100vh-0px)]"> */}
        <main
          className="flex flex-col flex-1 overflow-hidden bg-pageBackground bg-no-repeat"
          suppressHydrationWarning
          style={{
            backgroundImage: `url(${publicPathName}/ringbg.png)`,
            backgroundSize: "300px",
            backgroundPosition: "110% -120px",
          }}
        >
          <Header
            toggleSidebar={toggleSidebar}
            title={title}
            collapsed={sidebarCollapsed}
            userData={user}
          />
          {/* <div className="xl:px-10 py-8"> */}
          <div
            className="flex-1 overflow-y-auto xl:px-6 py-0 bg-no-repeat"
            style={{
              backgroundImage: `url(${publicPathName}/ringbg.png)`,
              backgroundSize: "400px",
              backgroundPosition: "-200px 30%",
            }}
          >
            <div className="rounded-2xl min-h-full">
              <Dashboard />
            </div>
          </div>
        </main>
      </div>
    </>
  );
}
