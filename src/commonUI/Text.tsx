"use client";

import React from "react";

interface CustomTextProps {
  children: React.ReactNode;
  className?: string;
  tag?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6" | "p" | "span" | "div";
  title?: string;
}

const CustomText: React.FC<CustomTextProps> = ({
  children,
  className = "",
  title,
  tag = "div",
}) => {
  const Tag = tag; // Render the appropriate tag dynamically

  return (
    <Tag className={`${className}`} title={title}>
      {children}
    </Tag>
  );
};

export default CustomText;
