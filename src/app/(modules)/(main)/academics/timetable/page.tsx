"use client";

import React, { useEffect } from "react";
import { usePageTitle } from "@/context/pageTitleContext";
import dynamic from "next/dynamic";
import WithAuth from "@/app/HOC/withAuth";

const Page = dynamic(() => import("@/components/timetable/index"));

function Timetable(props: any) {
  const { setTitle } = usePageTitle();

  useEffect(() => {
    setTitle("Timetable");
  }, [setTitle]);
  return <Page {...props} />;
}

export default WithAuth(Timetable);
