"use client";

import React, { useRef, useState, useEffect } from "react";
import { DateRange } from "react-date-range";
import { FiCalendar, FiX } from "react-icons/fi";
import "react-date-range/dist/styles.css";
import "react-date-range/dist/theme/default.css";
import "../../styles/dateRangePicker.css";

interface DateRangePickerProps {
  onDateChange?: (startDate: Date, endDate: Date) => void;
  initialStartDate?: Date;
  initialEndDate?: Date;
  placeholder?: string;
  className?: string;
  disabled?: boolean;
}

const DateRangePicker: React.FC<DateRangePickerProps> = ({
  onDateChange,
  initialStartDate = new Date(),
  initialEndDate = new Date(),
  placeholder = "Select date range",
  className = "",
  disabled = false,
}) => {
  const [range, setRange] = useState<any>([
    {
      startDate: initialStartDate,
      endDate: initialEndDate,
      key: "selection",
    },
  ]);

  const [open, setOpen] = useState(false);
  const refOne = useRef<HTMLDivElement>(null);

  // Format date for display
  const formatDate = (date: Date) => {
    return date.toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });
  };

  // Close when clicked outside
  const handleClickOutside = (e: MouseEvent) => {
    if (refOne.current && !refOne.current.contains(e.target as Node)) {
      setOpen(false);
    }
  };

  useEffect(() => {
    document.addEventListener("click", handleClickOutside, true);
    return () => {
      document.removeEventListener("click", handleClickOutside, true);
    };
  }, []);

  // Handle date range change
  const handleRangeChange = (item: any) => {
    setRange([item.selection]);
    if (onDateChange) {
      onDateChange(item.selection.startDate, item.selection.endDate);
    }
  };

  const clearRange = () => {
    setRange([
      {
        startDate: null,
        endDate: null,
        key: "selection",
      },
    ]);
  };

  return (
    <div className={`relative ${className}`}>
      <div
        className={`w-full border border-gray-300 px-4 py-2 rounded-md cursor-pointer bg-white hover:border-blue-400 transition-colors duration-200 flex items-center justify-between ${
          disabled ? "opacity-50 cursor-not-allowed" : ""
        }`}
        onClick={() => !disabled && setOpen(!open)}
      >
        <div className="flex items-center space-x-3">
          <span className="text-gray-400 text-sm placeholder-style">
            {range[0].startDate ? formatDate(range[0].startDate) : "DD/MM/YYYY"}
          </span>
          <span className="text-gray-400">-</span>
          <span className="text-gray-400 text-sm placeholder-style">
            {range[0].endDate ? formatDate(range[0].endDate) : "DD/MM/YYYY"}
          </span>
        </div>
        <div className="flex items-center space-x-2">
          {range[0].startDate && (
            <FiX
              className="w-4 h-4 text-gray-400 hover:text-red-500 cursor-pointer"
              onClick={(e) => {
                e.stopPropagation(); // prevent calendar toggle
                clearRange();
              }}
            />
          )}
          <FiCalendar className="w-5 h-5 text-gray-400" />
        </div>
        {/* <FiCalendar className="w-5 h-5 text-gray-400" /> */}
      </div>

      {open && !disabled && (
        <div
          ref={refOne}
          className="absolute z-50 mt-2 shadow-xl border border-gray-200 rounded-lg bg-white"
        >
          <DateRange
            editableDateInputs={true}
            onChange={handleRangeChange}
            moveRangeOnFirstSelection={false}
            ranges={range}
            rangeColors={["#3B82F6"]}
            className="rounded-lg"
          />
        </div>
      )}
    </div>
  );
};

export default DateRangePicker;
