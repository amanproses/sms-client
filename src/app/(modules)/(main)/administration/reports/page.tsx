"use client";

import React, { useEffect } from "react";
import { usePageTitle } from "@/context/pageTitleContext";
import dynamic from "next/dynamic";
import WithAuth from "@/app/HOC/withAuth";

const Page = dynamic(() => import("@/components/reports/index"));

function Reports(props: any) {
  const { setTitle } = usePageTitle();

  useEffect(() => {
    setTitle("Reports");
  }, [setTitle]);
  return <Page {...props} />;
}

export default WithAuth(Reports);
