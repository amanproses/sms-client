"use client";

import React, { useEffect } from "react";
import { usePageTitle } from "@/context/pageTitleContext";
import dynamic from "next/dynamic";
import WithAuth from "@/app/HOC/withAuth";

const Page = dynamic(() => import("@/components/homework/index"));

function Homework(props: any) {
  const { setTitle } = usePageTitle();

  useEffect(() => {
    setTitle("Homework");
  }, [setTitle]);
  return <Page {...props} />;
}

export default WithAuth(Homework);
