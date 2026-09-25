"use client";

import React, { useEffect } from "react";
import { usePageTitle } from "@/context/pageTitleContext";
import dynamic from "next/dynamic";
import WithAuth from "@/app/HOC/withAuth";

const Page = dynamic(() => import("@/components/transport/index"));

function Transport(props: any) {
  const { setTitle } = usePageTitle();

  useEffect(() => {
    setTitle("Transport");
  }, [setTitle]);
  return <Page {...props} />;
}

export default WithAuth(Transport);
