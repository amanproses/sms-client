"use client";
import WithAuth from "@/app/HOC/withAuth";
import { usePageTitle } from "@/context/pageTitleContext";
import dynamic from "next/dynamic";
import { useEffect } from "react";

const Page = dynamic(() => import("@/components/user/index"));

function UserManagementPage(props: any) {
  const { setTitle } = usePageTitle();

  useEffect(() => {
    setTitle("User Management");
  }, [setTitle]);

  return <Page {...props} />;
}

export default WithAuth(UserManagementPage);
