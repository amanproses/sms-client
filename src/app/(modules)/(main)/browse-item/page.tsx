"use client";

import React, { useEffect } from "react";
import { usePageTitle } from "@/context/pageTitleContext";
import dynamic from "next/dynamic";
import WithAuth from "@/app/HOC/withAuth";

const Page = dynamic(() => import("@/components/browse-item-list/index"));

function BrowseItem(props: any) {
  const { setTitle } = usePageTitle();

  useEffect(() => {
    setTitle("Browse Items");
  }, [setTitle]);
  return <Page {...props} />;
}

export default WithAuth(BrowseItem);