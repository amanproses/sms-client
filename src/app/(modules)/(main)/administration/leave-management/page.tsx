"use client";

import React, { useEffect } from "react";
import { usePageTitle } from "@/context/pageTitleContext";
import dynamic from "next/dynamic";
import WithAuth from "@/app/HOC/withAuth";

const Page = dynamic(() => import("@/components/leave-management/index"));

function LeaveManagement(props: any) {
  const { setTitle } = usePageTitle();

  useEffect(() => {
    setTitle("Leave Management");
  }, [setTitle]);
  return <Page {...props} />;
}

export default WithAuth(LeaveManagement);
