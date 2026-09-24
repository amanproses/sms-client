// "use client";
// import WithAuth from "@/app/HOC/withAuth";
// import { usePageTitle } from "@/context/pageTitleContext";
// import dynamic from "next/dynamic";
// import React, { useEffect } from "react";

// const Page = dynamic(() => import("@/components/location-management/index"));

// function Location(props: any) {
//   const { setTitle } = usePageTitle();

//   useEffect(() => {
//     setTitle("Location Management");
//   }, [setTitle]);
//   return <Page {...props} />;
// }

// export default WithAuth(Location);
