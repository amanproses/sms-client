"use client";

import React, { useState } from "react";
import CustomInput from "@/commonUI/Input";
import { FiSearch } from "react-icons/fi";
import { useDebounce } from "@/hooks/useDebounce";

const LocationSearch = ({ locationList, searchLocation, setSearchLocation, selectedLocation, setSelectedLocation, showDropdownLocation, setShowDropdownLocation, filter, setFilter }: any) => {



  const handleSearch = (e: any) => {

    const value = e.target.value;

    setSearchLocation(value);

    if (value.trim() !== "") {
      setShowDropdownLocation(true); //  Show dropdown only if query is not empty
    } else {
      setShowDropdownLocation(false);
      locationList([]);
    }
  };

//   const handleKeyDown = (e: any) => {
//     if (suggestions.length === 0) return;

//     if (e.key === "ArrowDown") {
//       e.preventDefault();
//       setSelectedIndex((prev) => {
//         const nextIndex = prev < suggestions.length - 1 ? prev + 1 : 0;
//         setSearchQuery(suggestions[nextIndex]);
//         return nextIndex;
//       });
//     }

//     if (e.key === "ArrowUp") {
//       e.preventDefault();
//       setSelectedIndex((prev) => {
//         const prevIndex = prev > 0 ? prev - 1 : suggestions.length - 1;
//         setSearchQuery(suggestions[prevIndex]);
//         return prevIndex;
//       });
//     }

//     if (e.key === "Enter") {
//       e.preventDefault();
//       if (selectedIndex !== -1) {
//         setSearchQuery(suggestions[selectedIndex]);
//         setShowDropdown(false);
//       }
//     }
//   };

  return (
    <div className="relative w-60">
      <CustomInput
        placeholder="Search Location..."
        value={searchLocation}
        onChange={handleSearch}
        // onKeyDown={handleKeyDown} // Add keyboard handling
      />

      {/* {showDropdown && suggestions.length > 0 && (  
        <ul className="absolute z-20 right-0 w-full bg-white border border-gray-700 rounded-md mt-1  overflow-y-auto max-h-56">
          {suggestions.map((item: any, index: number) => (
            <li
              key={index}
              className={`p-2 cursor-pointer hover:bg-gray-700 hover:text-white ${
                selectedIndex === index ? "bg-primary text-white" : ""
              }`}
              onClick={() => setSearchQuery(item)}
            >
              {item}
            </li>
          ))}
    </ul>
    )} */}
    </div>
    );
};

export default LocationSearch;
