"use client";

import React, { useEffect } from "react";
import { usePageTitle } from "@/context/pageTitleContext";
import dynamic from "next/dynamic";
import WithAuth from "@/app/HOC/withAuth";

const Page = dynamic(() => import("@/components/profile/index"));

function Profile(props: any) {
  const { setTitle } = usePageTitle();

  useEffect(() => {
    setTitle("Profile");
  }, [setTitle]);
  return <Page {...props} />;
}

export default WithAuth(Profile);