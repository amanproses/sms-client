"use client";

import React, { useEffect } from "react";
import { usePageTitle } from "@/context/pageTitleContext";
import dynamic from "next/dynamic";
import WithAuth from "@/app/HOC/withAuth";

const Page = dynamic(() => import("@/components/requests-sent-list/index"));

function RequestSent(props: any) {
  const { setTitle } = usePageTitle();

  useEffect(() => {
    setTitle("My Requests");
  }, [setTitle]);
  return <Page {...props} />;
}

export default WithAuth(RequestSent);
