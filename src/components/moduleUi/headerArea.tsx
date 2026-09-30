"use client";

import { publicPathName, ROLE } from "@/utils/constants";
import Link from "next/link";
import React, { useState } from "react";
import Logo from "../mainLayout/Logo";

export default function HeaderArea({ title, children, user, collapsed }: any) {
  return (
    // <div className="flex justify-between mt-8 flex-col gap-2 sm:flex-row">
    <div className="flex justify-between items-center mt-0 flex-row gap-2 ">
      {/* {(user?.KYCStatus !== "Approved" && user?.roleId !== ROLE.SUPER_ADMIN && user?.roleId !== ROLE.ADMIN) && ( */}
      <div className="cursor-pointer hidden  p-3 w-60 h-16">
        {/* <Link href="/">
          <Logo link={`${publicPathName}/logoT.png`} />
        </Link> */}
      </div>
      {/* )} */}
      <div
        className={`font-semibold lg:text-2xl sm:ml-0 font-montserrat ${!collapsed ? "pl-6" : "pl-0"}  `}
      >
        {title}
      </div>
      <div className="flex gap-2">{children}</div>
    </div>
  );
}
