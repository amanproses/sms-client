"use client";

import React from "react";

interface CustomRadioProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  checked?: boolean;
  labelColor?: string;
}

const CustomRadio: React.FC<CustomRadioProps> = ({
  label,
  className = "",
  checked,
  labelColor,
  ...props
}) => {

  // console.log(label,"labellabellabel")
  // Determine label color based on checked state and value
  if (labelColor) labelColor = labelColor;
  else if (checked) labelColor = "text-primary";

  return (
    <label className="flex items-center gap-2 cursor-pointer">
      <input
        type="radio"
        className={`radio checked:text-primary ${className}`}
        checked={checked}
        {...props}
      />
      {label && <span className={`${labelColor} font-regular text-sm`}>{label}</span>}
    </label>
  );
};

export default CustomRadio;
