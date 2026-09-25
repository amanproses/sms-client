"use client";

import React, { useEffect } from "react";
import { usePageTitle } from "@/context/pageTitleContext";
import dynamic from "next/dynamic";
import WithAuth from "@/app/HOC/withAuth";

const Page = dynamic(() => import("@/components/teachers-staff/index"));

function TeachersStaff(props: any) {
  const { setTitle } = usePageTitle();

  useEffect(() => {
    setTitle("Teachers & Staff");
  }, [setTitle]);
  return <Page {...props} />;
}

export default WithAuth(TeachersStaff);
