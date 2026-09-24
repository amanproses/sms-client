"use client";

import React, { useEffect } from "react";
import { usePageTitle } from "@/context/pageTitleContext";
import dynamic from "next/dynamic";
import WithAuth from "@/app/HOC/withAuth";

const Page = dynamic(() => import("@/components/messages/index"));

function Message(props: any) {
  const { setTitle } = usePageTitle();

  useEffect(() => {
    setTitle("Message");
  }, [setTitle]);
  return <Page {...props} />;
}

export default WithAuth(Message);