"use client";

import React, { useEffect } from "react";
import { usePageTitle } from "@/context/pageTitleContext";
import dynamic from "next/dynamic";
import WithAuth from "@/app/HOC/withAuth";

const Page = dynamic(() => import("@/components/students/index"));

function Students(props: any) {
  const { setTitle } = usePageTitle();

  useEffect(() => {
    setTitle("Students");
  }, [setTitle]);
  return <Page {...props} />;
}

export default WithAuth(Students);
