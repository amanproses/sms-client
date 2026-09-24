"use client";

import React, { Suspense, useEffect } from "react";
import { usePageTitle } from "@/context/pageTitleContext";
import dynamic from "next/dynamic";
import WithAuth from "@/app/HOC/withAuth";

const Page = dynamic(() => import("@/components/requests-received-list/index"));

function RequestReceived(props: any) {
  const { setTitle } = usePageTitle();

  useEffect(() => {
    setTitle("Requests");
  }, [setTitle]);
  return <Suspense fallback={<div>Loading  Received Requests...</div>}><Page {...props} /></Suspense> 
}

export default WithAuth(RequestReceived);