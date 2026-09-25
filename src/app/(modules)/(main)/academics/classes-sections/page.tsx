"use client";

import React, { useEffect } from "react";
import { usePageTitle } from "@/context/pageTitleContext";
import dynamic from "next/dynamic";
import WithAuth from "@/app/HOC/withAuth";

const Page = dynamic(() => import("@/components/classes-sections/index"));

function ClassesSections(props: any) {
  const { setTitle } = usePageTitle();

  useEffect(() => {
    setTitle("Classes & Sections");
  }, [setTitle]);
  return <Page {...props} />;
}

export default WithAuth(ClassesSections);
