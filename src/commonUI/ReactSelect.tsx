"use client";

import React, { useEffect, useState } from "react";
import Select from "react-select";
import makeAnimated from "react-select/animated";

type propTypes = {
  onChange?: (value: any, action: any) => void;
  items: any[];
  bindValue: string;
  bindName: string;
  disabled?: boolean;
  name?: string;
  placeholder?: string;
  isMulti?: boolean;
  value?: any;
  isClearable?: boolean;
  className?: string;
  label?: string;
  error?: string | any;
  id?: string;
  onMenuScrollToBottom?: any;
  isLoading?: boolean;
  onInputChange?: any;
  required?: boolean;
  defaultValue?: any;
  options?: any[];
};

function CustomReactSelect({
  onChange,
  options,
  items,
  bindValue,
  bindName,
  disabled,
  name,
  placeholder,
  isMulti,
  value,
  isClearable,
  className,
  label,
  error,
  id,
  onMenuScrollToBottom,
  isLoading,
  onInputChange,
  required,
  defaultValue,
}: propTypes) {
  const [selectedValue, setSelectedValue] = useState(defaultValue || null);

  useEffect(() => {
    if (value) {
      setSelectedValue(value);
    } else if (defaultValue) {
      setSelectedValue(defaultValue);
    }
  }, [value, defaultValue]);

  const handleChange = (selectedOption: any) => {
    setSelectedValue(selectedOption);
    if (onChange) {
      onChange(selectedOption, { action: "select-option" });
    }
  };
  const animatedComponents = makeAnimated();

  const customStyles: any = {
    control: (base: any, state: any) => ({
      ...base,
      alignItems: "center",
      justifyContent: "space-between",
      maxHeight: "2.25rem",
      position: "relative",
      transition: "all 100ms",
      boxSizing: "border-box",
      outline: "none",
      border: "none",
      boxShadow: "none",
      display: "flex",
      fontSize: "0.75rem",
      backgroundColor: "transparent",
      borderRadius: "10px",
    }),
    menu: (provided: any) => ({
      ...provided,
      zIndex: 9999, // even higher!
      fontSize: "0.75rem", // Custom font size for menu (dropdown)
    }),
    menuPortal: (base: any) => ({
      ...base,
      zIndex: 9999, // <--- THIS is what you want
    }),
    option: (provided: any, state: any) => ({
      ...provided,
      fontSize: "0.75rem", // Custom font size for each option
      backgroundColor: state.isSelected
      ? "var(--color-primary)"
      : 
      state.isFocused
      ? "#07bc0c1c"
      : "white",
      color: state.isSelected ? "white" : "black",   
    }),
    singleValue: (provided: any) => ({
      ...provided,
      fontSize: "0.75rem", // Custom font size for the selected value
    }),
  };

  return (
    <>
      <div>
        {isMulti ? (
          <>
            <div>
              <fieldset className="fieldset relative py-0">
                {label && (
                  <>
                    <div className="flex items-center justify-start flex-wrap">
                      <legend className="fieldset-legend">
                        {label}
                        {required ? <span className="text-red-500 ml-1">*</span> : null}
                      </legend>
                    </div>
                  </>
                )}
                <Select
                  options={items}
                  getOptionLabel={(option: any) => `${option[bindName]}`}
                  getOptionValue={(option: any) => `${option[bindValue]}`}
                  value={value}
                  components={animatedComponents}
                  isDisabled={disabled}
                  isSearchable={true}
                  placeholder={placeholder}
                  onChange={onChange}
                  closeMenuOnSelect={!isMulti}
                  name={name}
                  isMulti={isMulti}
                  className={`react-select-container border focus-within:outline-none! focus-within:ring-1 focus-within:ring-primary focus-within:border-primary transition-all duration-200 ease-in-out  min-h-10 bg-white ${error ? 'border-red-500 border!' : 'border-stroke-color'} ${className}`}
                  classNamePrefix="react-select"
                  menuPortalTarget={typeof window !== 'undefined' ? document.body : null}
                  menuPosition={"fixed"}
                  menuPlacement={"auto"}
                  id={id}
                  onMenuScrollToBottom={onMenuScrollToBottom}
                  isLoading={isLoading}
                  onInputChange={onInputChange}
                  defaultValue={defaultValue}
                  styles={{
                    menuPortal: base => ({ ...base, zIndex: 9999 , borderRadius: "8px"})
                  }}
                />
              </fieldset>
            </div>
          </>
        ) : (
          <>
            <div>
              <fieldset className="fieldset relative rounded-[10px]!">
                {label && (
                  <>
                    <div className="flex items-center justify-start flex-wrap">
                      <legend className="fieldset-legend">
                        {label}
                        {required ? <span className="text-red-500 ml-1">*</span> : null}
                      </legend>
                    </div>
                  </>
                )}
                <Select
                  options={items}
                  getOptionLabel={(option: any) => `${option[bindName]}`}
                  getOptionValue={(option: any) => `${option[bindValue]}`}
                  value={
                    defaultValue
                      ? items?.find(
                          (option: any) => option[bindValue] === selectedValue
                        )
                      : items?.filter((option: any) => {
                          return option[bindValue] == value;
                        })
                  }
                  // value={items?.find((option: any) => option[bindValue] === selectedValue)}
                  instanceId="ID"
                  components={animatedComponents}
                  isDisabled={disabled}
                  isSearchable={true}
                  placeholder={placeholder}
                  onChange={onChange}
                  name={name}
                  styles={customStyles}
                  className={`react-select-container border focus-within:outline-none! focus-within:ring-1 focus-within:ring-primary focus-within:border-primary transition-all duration-200 ease-in-out rounded-lg min-h-10 bg-white ${error ? 'border-red-500 border!' : 'border-stroke-color'} ${className}`}
                  classNamePrefix="react-select"
                  isClearable={isClearable || false}
                  menuPortalTarget={typeof window !== 'undefined' ? document.body : null}
                  menuPosition={"fixed"}
                  menuPlacement={"auto"}
                  id={id}
                  onMenuScrollToBottom={onMenuScrollToBottom}
                  isLoading={isLoading}
                  onInputChange={onInputChange}
                  defaultValue={defaultValue}
                  // styles={{
                  //   menuPortal: base => ({ ...base, zIndex: 9999 })
                  // }}
                />
              </fieldset>
            </div>
          </>
        )}

        {error ? <p className="text-red-500 text-[10px] mt-0.5">{error}</p> : null}
      </div>
    </>
  );
}

export default CustomReactSelect;
