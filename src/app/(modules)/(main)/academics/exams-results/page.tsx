"use client";

import React, { useEffect } from "react";
import { usePageTitle } from "@/context/pageTitleContext";
import dynamic from "next/dynamic";
import WithAuth from "@/app/HOC/withAuth";

const Page = dynamic(() => import("@/components/exams-results/index"));

function ExamsResults(props: any) {
  const { setTitle } = usePageTitle();

  useEffect(() => {
    setTitle("Exams & Results");
  }, [setTitle]);
  return <Page {...props} />;
}

export default WithAuth(ExamsResults);
