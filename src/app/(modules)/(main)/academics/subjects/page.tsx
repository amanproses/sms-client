"use client";

import React, { useEffect } from "react";
import { usePageTitle } from "@/context/pageTitleContext";
import dynamic from "next/dynamic";
import WithAuth from "@/app/HOC/withAuth";

const Page = dynamic(() => import("@/components/subjects/index"));

function Subjects(props: any) {
  const { setTitle } = usePageTitle();

  useEffect(() => {
    setTitle("Subjects");
  }, [setTitle]);
  return <Page {...props} />;
}

export default WithAuth(Subjects);
