"use client";

import React, { useEffect } from "react";
import { usePageTitle } from "@/context/pageTitleContext";
import dynamic from "next/dynamic";
import WithAuth from "@/app/HOC/withAuth";

const Page = dynamic(() => import("@/components/events-calendar/index"));

function EventsCalendar(props: any) {
  const { setTitle } = usePageTitle();

  useEffect(() => {
    setTitle("Events & Calendar");
  }, [setTitle]);
  return <Page {...props} />;
}

export default WithAuth(EventsCalendar);
