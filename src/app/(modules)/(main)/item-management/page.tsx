"use client";
import WithAuth from "@/app/HOC/withAuth";
import { usePageTitle } from "@/context/pageTitleContext";
import dynamic from "next/dynamic";
import React, { useEffect } from "react";

const Page = dynamic(() => import("@/components/item-management"));

function ItemManagement(props: any) {
  const { setTitle } = usePageTitle();

  useEffect(() => {
    setTitle("Item Management");
  }, [setTitle]);
  return <Page {...props} />;
}

export default WithAuth(ItemManagement);
