"use client";

import React from "react";

interface CustomCheckboxProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  labelClassName?: string;
  error?: any;
}

const CustomCheckbox: React.FC<CustomCheckboxProps> = ({
  error,
  label,
  labelClassName = "",
  className = "",
  checked,
  onChange,
  ...props
}) => {
  return (
    <fieldset className="fieldset">
    <label className="flex items-center gap-2 cursor-pointer">
      <input
        type="checkbox"
        className={`checkbox checked:bg-primary before:bg-white border-accent checked:border-primary  w-4 h-4 min-w-4 min-h-4 !p-0.5 rounded-md ${className}`}
        checked={checked}
        onChange={onChange}
        {...props}
      />
      {label && <span className={`label-text text-base-content text-xs ${labelClassName}`}>{label}</span>}
      {error && <span className="text-red-900 text-xs">{error}</span>}
    </label>
    </fieldset>
  );
};

export default CustomCheckbox;
