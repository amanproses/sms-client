"use client";

import Logo from "@/components/mainLayout/Logo";
import { publicPathName } from "@/utils/constants";
import React from "react";
import { IoBoatOutline } from "react-icons/io5";

function CustomLoading() {
  return (
    <div className="p-5 rounded-2xl bg-white/10">
      <div className="bg-black/0 h-32 w-32 flex justify-center items-center rounded-full mx-auto">
        {/* <IoBoatOutline size={48} className="animate-bounce text-primary" /> */}
        <Logo link={`${publicPathName}/ringbg.png`} className="animate-spin w-64 aspect-square" />
      <div className="skeleton skeleton-text absolute">Loading...</div>
      </div>
    </div>
  );
}

export default CustomLoading;
