"use client";

import React, { useEffect } from "react";
import { usePageTitle } from "@/context/pageTitleContext";
import dynamic from "next/dynamic";
import WithAuth from "@/app/HOC/withAuth";

const Page = dynamic(() => import("@/components/request-management/index"));

function RequestReceived(props: any) {
  const { setTitle } = usePageTitle();

  useEffect(() => {
    setTitle("Request Management");
  }, [setTitle]);
  return <Page {...props} />;
}

export default WithAuth(RequestReceived);