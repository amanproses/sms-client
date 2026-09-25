"use client";

import React, { useEffect } from "react";
import { usePageTitle } from "@/context/pageTitleContext";
import dynamic from "next/dynamic";
import WithAuth from "@/app/HOC/withAuth";

const Page = dynamic(() => import("@/components/attendance/index"));

function Attendance(props: any) {
  const { setTitle } = usePageTitle();

  useEffect(() => {
    setTitle("Attendance");
  }, [setTitle]);
  return <Page {...props} />;
}

export default WithAuth(Attendance);
