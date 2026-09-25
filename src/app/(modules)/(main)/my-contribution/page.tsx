"use client";

import React, { Suspense, useEffect } from "react";
import { usePageTitle } from "@/context/pageTitleContext";
import dynamic from "next/dynamic";
import WithAuth from "@/app/HOC/withAuth";

const Page = dynamic(() => import("@/components/my-contribution/index"));

function MyContributions(props: any) {
  const { setTitle } = usePageTitle();

  useEffect(() => {
    setTitle("My Contributions");
  }, [setTitle]);
  return <Suspense fallback={<div>Loading My Contributions...</div>}><Page {...props} /></Suspense> ;
}

export default WithAuth(MyContributions);