"use client";

import FullPageLoader from "@/commonUI/FullPageLoader";
import Header from "@/components/mainLayout/header";
import Sidebar from "@/components/mainLayout/sidebar";
import HeaderArea from "@/components/moduleUi/headerArea";
import { PageTitleProvider, usePageTitle } from "@/context/pageTitleContext";
import { getLsUser } from "@/services/localStorageService";
import { publicPathName, ROLE } from "@/utils/constants";
import { useEffect, useState } from "react";
// other imports...

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <PageTitleProvider>
      <AuthLayoutContent>{children}</AuthLayoutContent>
    </PageTitleProvider>
  );
}

function AuthLayoutContent({ children }: { children: React.ReactNode }) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const { title } = usePageTitle(); // get title from context

  const toggleSidebar = () => setSidebarCollapsed(!sidebarCollapsed);

  const user = getLsUser()?.user;

  useEffect(() => {
    const prefersDark = window.matchMedia(
      "(prefers-color-scheme: dark)"
    ).matches;
    if (prefersDark) {
      document.documentElement.setAttribute("data-theme", "dark");
    } else {
      document.documentElement.setAttribute("data-theme", "light");
    }
  }, []);

  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  // if (!mounted) return <FullPageLoader isVisible={true} />;

  return (
    <div className={`flex h-screen w-screen   bg-white `} data-theme="light">
      {/* for web */}
      {(user?.roleId === ROLE.SUPER_ADMIN ||
        user?.roleId === ROLE.ADMIN ||
        user?.KYCStatus === "Approved") && (
        <>
          <div
            className={`hidden lg:block transition-all duration-300 ease-in-out  ${
              sidebarCollapsed ? "w-16 " : "w-[228px]  "
            }`}
          >
            <Sidebar
              toggleSidebar={toggleSidebar}
              collapsed={sidebarCollapsed}
            />
          </div>
          {/* for mobile */}
          <div
            className={`fixed z-50 top-0 h-screen   bg-white lg:hidden transition-all duration-300 ease-in-out ${
              sidebarCollapsed ? "-left-full" : "left-0 w-[250px] "
            }`}
          >
            <Sidebar
              toggleSidebar={toggleSidebar}
              collapsed={sidebarCollapsed}
            />
          </div>
        </>
      )}
      {/* <main className="flex-1 overflow-y-auto xl:px-0 bg-pageBackground rounded-l-3xl min-h-screen"> */}
      {/* <main className="flex flex-col flex-1 overflow-hidden bg-mainbackground rounded-lg lg:rounded-l-3xl"> */}
      <main
        className="flex flex-col flex-1 overflow-hidden bg-pageBackground bg-no-repeat"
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
        <div
          className="flex-1 overflow-y-auto xl:px-6 py-0 bg-no-repeat "
          style={{
            backgroundImage: `url(${publicPathName}/ringbg.png)`,
            backgroundSize: "400px",
            backgroundPosition: "-200px 30%",
          }}
        >
          {/* <div className="flex-1 overflow-y-auto xl:px-6 py-0 bg-pageBackground"> */}
          <div className={`rounded-2xl min-h-[calc(100vh-100px)] ${!sidebarCollapsed ? "ml-4" : "ml-0"}  bg-pageBackground`}>
            {!mounted ? (
              <FullPageLoader isVisible={true} />
            ): (
              <>
            {children
            }</>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
