"use client";

import React from "react";
import { BiArrowBack } from "react-icons/bi";
import { IoMdArrowRoundBack } from "react-icons/io";

interface CustomBackButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  label?: string;
  loading?: boolean;
  onClick?: () => void;
}

const CustomBackButton: React.FC<CustomBackButtonProps> = ({
  label,
  loading = false,
  className = "",
  children,
  onClick,
  disabled,
  ...props
}) => {
  return (

    <span
      {...props}
      onClick={onClick}
      className={`mt-2 text-xs text-primary  cursor-pointer flex justify-start items-center font-semibold gap-1 hover:bg-accent p-1 rounded-lg ${className}`}
    >
      {/* <IoMdArrowRoundBack size={15} /> */}
      <BiArrowBack size={18} /> Back
    </span>
  );
};

export default CustomBackButton;
