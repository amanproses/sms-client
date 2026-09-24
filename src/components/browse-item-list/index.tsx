"use client";

import CustomInput from "@/commonUI/Input";
import CustomReactSelect from "@/commonUI/ReactSelect";
import api from "@/utils/api";
import { handleServerError, toastAlert } from "@/utils/helpers";
import { useEffect, useRef, useState } from "react";
import { FiSearch } from "react-icons/fi";
import Pagination from "../commonGrid/components/pagination";
import ContributionDetailModal from "../my-contribution/components/ContributionDetailModal";
import EquipmentCard from "../my-contribution/components/EquipmentCard";
import CustomButton from "@/commonUI/Button";
import { IoLocationOutline } from "react-icons/io5";
import { IoMdClose } from "react-icons/io";
import { GrLocation } from "react-icons/gr";
import CustomText from "@/commonUI/Text";

function BrowseItemList() {
  const [searchQuery, setSearchQuery] = useState("");
  const [filter, setFilter] = useState({});
  // const [filter, setFilter] = useState({city: "",condition:""});
  const showViewDetailModalRef = useRef<HTMLDivElement>(null);
  const [totalCount, setTotalCount] = useState(0);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState<number>(30);
  const [itemList, setItemList] = useState<any>([]);

  const [showViewDetailModal, setShowViewDetailModal] = useState(false);
  const [selectedEquipment, setSelectedEquipment] = useState<any>(null);

  const [categoryId, setCategoryId] = useState<any>(null);
  const [categoryList, setCategoryList] = useState<any>([]);
  const [activityTypeList, setActivityTypeList] = useState<any>([]);
  const [activityTypeId, setActivityTypeId] = useState<any>(null);

  const [searchCityName, setSearchCityName] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const [suggestionsCityList, setSuggestionsCityList] = useState<any>([]);

  const [searchCountryName, setSearchCountryName] = useState("");
  const [showDropdownCountry, setShowDropdownCountry] = useState(false);
  const [selectedIndexCountry, setSelectedIndexCountry] = useState(-1);
  const [suggestionsCountryList, setSuggestionsCountryList] = useState<any>([]);

  const [locationList, setLocationList] = useState<any>([]);
  const [searchLocation, setSearchLocation] = useState("");
  const [selectedLocation, setSelectedLocation] = useState<any>(null);
  const [showDropdownLocation, setShowDropdownLocation] = useState(false);

  const [searchStateName, setSearchStateName] = useState("");
  const [showDropdownState, setShowDropdownState] = useState(false);
  const [selectedIndexState, setSelectedIndexState] = useState(-1);
  const [suggestionsStateList, setSuggestionsStateList] = useState<any>([]);
  const [showColumnsDropdown, setShowColumnsDropdown] = useState(false);

  // Add these state variables for selected locations
  const [selectedCountry, setSelectedCountry] = useState("");
  const [selectedState, setSelectedState] = useState("");
  const [selectedCity, setSelectedCity] = useState("");

  // Add these state variables for displaying selected locations
  const [displayedCountry, setDisplayedCountry] = useState("");
  const [displayedState, setDisplayedState] = useState("");
  const [displayedCity, setDisplayedCity] = useState("");

  // Add these state variables for temporary filters
  const [tempFilters, setTempFilters] = useState({
    countryID: null,
    stateID: null,
    cityID: null,
  });

  useEffect(() => {
    // debugger
    getMyBrowseItemsList();
    // debugger
  }, [page, limit, searchQuery, filter]);

  const getMyBrowseItemsList = async () => {
    try {
      let payload: any = {};
      if (searchQuery.length > 2) {
        payload.search = searchQuery;
      }

      const apiRes = await api.get("/item/getbrowseitems", {
        params: {
          filters: JSON.stringify({
            ...payload,
            ...filter,
          }),
          limit: limit,
          page: page,
        },
      });

      const result = apiRes?.data?.data;

      if (result) {
        setTotalCount(result.count);
        setItemList(result.rows);
      }
    } catch (error) {
      handleServerError(error);
    }
  };

  const showViewDetailModalOpen = () => setShowViewDetailModal(true);
  const showViewDetailModalClose = () => setShowViewDetailModal(false);

  const handleViewDetails = (equipmentId: string) => {
    const equipment = itemList.find((item: any) => item.id === equipmentId);
    if (equipment) {
      setSelectedEquipment(equipment);
      showViewDetailModalOpen();
    }
  };

  const handleCloseDetailModal = () => {
    showViewDetailModalClose();
    setSelectedEquipment(null);
  };

  useEffect(() => {
    // getMyBrowseItemsList();
    getActivityTypeList();
  }, []);

  // API Call with Debounce Effect
  useEffect(() => {
    if (!searchCityName) {
      setSuggestionsCityList([]);
      return;
    }

    if (!showDropdown) return;

    const delayDebounce = setTimeout(async () => {
      try {
        let response = await api.get(`/city/getCityListByName`, {
          params: {
            cityName: searchCityName,
          },
        });

        setSuggestionsCityList(response.data.data || []);
        setShowDropdown(true);
      } catch (error) {
        console.error("Error fetching search results:", error);
      }
    }, 1000);

    return () => clearTimeout(delayDebounce);
  }, [searchCityName]);

  // API Call with Debounce Effect for State
  useEffect(() => {
    if (!searchStateName) {
      setSuggestionsStateList([]);
      return;
    }
    if (!showDropdownState) return;

    const delayDebounce = setTimeout(async () => {
      try {
        let response = await api.get(`/state/getStateListByName`, {
          params: {
            stateName: searchStateName,
          },
        });

        setSuggestionsStateList(response.data.data || []);
        setShowDropdownState(true);
      } catch (error) {
        console.error("Error fetching search results:", error);
      }
    }, 1000);

    return () => clearTimeout(delayDebounce);
  }, [searchStateName]);

  // API Call with Debounce Effect
  useEffect(() => {
    if (!searchCountryName) {
      setSuggestionsCountryList([]);
      return;
    }
    if (!showDropdownCountry) return;

    const delayDebounce = setTimeout(async () => {
      try {
        let response = await api.get(`/country/getCountryListByName`, {
          params: {
            countryName: searchCountryName,
          },
        });

        setSuggestionsCountryList(response.data.data || []);
        setShowDropdownCountry(true);
      } catch (error) {
        console.error("Error fetching search results:", error);
      }
    }, 1000);

    return () => clearTimeout(delayDebounce);
  }, [searchCountryName]);

  useEffect(() => {
    if (!searchLocation) {
      setLocationList([]);
      return;
    }

    if (!showDropdownLocation) return;

    const delayDebounce = setTimeout(async () => {
      getLocationList();
    }, 1000);

    return () => clearTimeout(delayDebounce);
  }, [searchLocation]);

  const getCategortList = async (activityTypeId?: any) => {
    try {
      // let apiUrl = "/item-category/getActiveItemCategory";
      // if (activityTypeId) {
      const apiUrl = `/item-category/getActiveItemCategoryByActivityID/${activityTypeId}`;
      // }

      const apiRes = await api.get(apiUrl);
      const result = apiRes?.data?.data;
      if (result) {
        setCategoryList(result);
      }
    } catch (error) {
      handleServerError(error);
    }
  };
  const getActivityTypeList = async () => {
    try {
      const apiRes = await api.get("/activity-type/getActiveActivityType");
      const result = apiRes?.data?.data;
      if (result) {
        setActivityTypeList(result);
      }
    } catch (error) {
      handleServerError(error);
    }
  };

  const getLocationList = async () => {
    try {
      const apiRes = await api.get("/city/getAllLocation", {
        params: {
          name: searchLocation,
        },
      });
      const result = apiRes?.data?.data;

      let locationArr: any = [];
      if (result) {
        for (let it of result) {
          if (it.city) {
            const name = `${it.city.cityName}, ${it.city.state.stateName}`;
            const obj = {
              name,
              cityId: it.city.id,
            };
            locationArr.push(obj);
          }
          if (it.state) {
            const name = `${it.state.stateName}, ${it.state.country.countryName}`;
            const obj = {
              name,
              stateId: it.state.id,
            };
            locationArr.push(obj);
          }
          if (it.country) {
            const name = it.country.countryName;
            const obj = {
              name,
              countryId: it.country.id,
            };
            locationArr.push(obj);
          }
        }
        setLocationList(locationArr);
        setShowDropdownLocation(true);
      }
    } catch (error) {
      handleServerError(error);
    }
  };

  const onPageChange = (page: number) => {
    setPage(page);
  };

  const onLimitChange = (newLimit: any) => {
    setLimit(newLimit);
    setPage(1); // Reset to first page when limit changes
  };

  // Handle input change
  const handleSearchCity = (e: any) => {
    const value = e.target.value;

    if (!value) {
      setSelectedCity(""); // Clear selected city
      setTempFilters((prev: any) => ({ ...prev, cityID: null }));
    }

    setSearchCityName(value);
    setShowDropdown(true);
    setSelectedIndex(-1); // Reset selection
  };

  // Handle input change
  const handleSearchCountry = (e: any) => {
    const value = e.target.value;
    setSearchCountryName(value);
    if (!value) {
      setSelectedCountry(""); // Clear selected country
      setTempFilters((prev: any) => ({ ...prev, countryID: null }));
    }
    setShowDropdownCountry(true);
    setSelectedIndexCountry(-1);
  };
  // Handle selecting a suggestion
  const handleSelectCountrySuggestion = async (suggestion: any) => {
    setSearchCountryName(suggestion);
    setSelectedCountry(suggestion); // Store selected country
    setShowDropdownCountry(false);
    setSelectedIndexCountry(-1);

    let searchCountry: any = suggestionsCountryList?.find(
      (item: any) => item.countryName === suggestion
    );

    if (searchCountry) {
      setTempFilters({ ...tempFilters, countryID: searchCountry.id });
    }
  };

  // Handle selecting a suggestion
  const handleSelectStateSuggestion = async (suggestion: any) => {
    setSearchStateName(suggestion);
    setSelectedState(suggestion); // Store selected state
    setShowDropdownState(false);
    setSelectedIndexState(-1);

    let searchState: any = suggestionsStateList?.find(
      (item: any) => item.stateName === suggestion
    );

    if (searchState) {
      setTempFilters({ ...tempFilters, stateID: searchState.id });
    }
  };

  // Handle selecting a suggestion
  const handleSelectCitySuggestion = async (suggestion: any) => {
    setSearchCityName(suggestion);
    setSelectedCity(suggestion); // Store selected city
    setShowDropdown(false);
    setSelectedIndex(-1); // Reset selection

    let searchCity: any = suggestionsCityList?.find(
      (item: any) => item.cityName === suggestion
    );

    if (searchCity) {
      setTempFilters({ ...tempFilters, cityID: searchCity.id });
    }
  };

  // Add handler for Apply button
  const handleApplyFilters = () => {
    setFilter({
      ...filter,
      ...tempFilters,
    });
    // Update displayed locations only when applying filters
    setDisplayedCountry(selectedCountry);
    setDisplayedState(selectedState);
    setDisplayedCity(selectedCity);
    setShowColumnsDropdown(false);
  };

  // Handle keyboard navigation
  const handleKeyDown = async (e: any) => {
    if (suggestionsCityList.length === 0) return;

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((prev) => {
        const nextIndex = prev < suggestionsCityList.length - 1 ? prev + 1 : 0;
        setSearchCityName(suggestionsCityList[nextIndex].cityName); // ✅ Update input field
        return nextIndex;
      });
    }

    if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex((prev) => {
        const prevIndex = prev > 0 ? prev - 1 : suggestionsCityList.length - 1;
        setSearchCityName(suggestionsCityList[prevIndex].cityName); // ✅ Update input field
        return prevIndex;
      });
    }

    if (e.key === "Enter") {
      e.preventDefault(); // Prevent form submission

      if (selectedIndex >= 0 && selectedIndex < suggestionsCityList.length) {
        const selectedCity = suggestionsCityList[selectedIndex];
        if (selectedCity) {
          setSearchCityName(selectedCity.cityName); // ✅ Ensure `selectedCity` exists
          setShowDropdown(false);
          setSelectedIndex(-1);

          let city = suggestionsCityList.find(
            (item: any) => item.cityName === selectedCity.cityName
          );

          if (!city) {
            return toastAlert("error", "City not found!");
          }
        }
      }
    }
  };

  // Handle keyboard navigation
  // const handleKeyDownCountry = async (e: any) => {
  //   if (suggestionsCountryList.length === 0) return;

  //   if (e.key === "ArrowDown") {
  //     e.preventDefault();
  //     setSelectedIndexCountry((prev) => {
  //       const nextIndex =
  //         prev < suggestionsCountryList.length - 1 ? prev + 1 : 0;
  //       setSearchCountryName(suggestionsCountryList[nextIndex].countryName); // ✅ Update input field
  //       return nextIndex;
  //     });
  //   }

  //   if (e.key === "ArrowUp") {
  //     e.preventDefault();
  //     setSelectedIndexCountry((prev) => {
  //       const prevIndex =
  //         prev > 0 ? prev - 1 : suggestionsCountryList.length - 1;
  //       setSearchCountryName(suggestionsCountryList[prevIndex].countryName); // ✅ Update input field
  //       return prevIndex;
  //     });
  //   }

  //   if (e.key === "Enter") {
  //     e.preventDefault(); // Prevent form submission

  //     if (
  //       selectedIndexCountry >= 0 &&
  //       selectedIndexCountry < suggestionsCountryList.length
  //     ) {
  //       const selectedCountry = suggestionsCountryList[selectedIndexCountry];
  //       if (selectedCountry) {
  //         setSearchCountryName(selectedCountry.countryName); // ✅ Ensure `selectedCountry` exists
  //         setShowDropdownCountry(false);
  //         setSelectedIndexCountry(-1);

  //         let country = suggestionsCountryList.find(
  //           (item: any) => item.countryName === selectedCountry.countryName
  //         );

  //         if (!country) {
  //           return toastAlert("error", "Country not found!");
  //         }
  //       }
  //     }
  //   }
  // };

  const handleKeyDownCountry = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndexCountry((prev) =>
        Math.min(prev + 1, suggestionsCountryList.length - 1)
      );
      setShowDropdownCountry(true);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndexCountry((prev) => Math.max(prev - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (
        selectedIndexCountry >= 0 &&
        suggestionsCountryList[selectedIndexCountry]
      ) {
        handleSelectCountrySuggestion(
          suggestionsCountryList[selectedIndexCountry].countryName
        );
      } else if (suggestionsCountryList.length === 1) {
        handleSelectCountrySuggestion(suggestionsCountryList[0].countryName);
      }
    } else if (e.key === "Escape") {
      setShowDropdownCountry(false);
      setSelectedIndexCountry(-1);
    }
  };

  // Handle input change for state
  const handleSearchState = (e: any) => {
    const value = e.target.value;

    if (!value) {
      setSelectedState(""); // Clear selected state
      setTempFilters((prev: any) => ({ ...prev, stateID: null }));
    }

    setSearchStateName(value);
    setShowDropdownState(true);
    setSelectedIndexState(-1);
  };

  // Handle keyboard navigation for state
  // const handleKeyDownState = async (e: any) => {
  //   if (suggestionsStateList.length === 0) return;

  //   if (e.key === "ArrowDown") {
  //     e.preventDefault();
  //     setSelectedIndexState((prev) => {
  //       const nextIndex = prev < suggestionsStateList.length - 1 ? prev + 1 : 0;
  //       setSearchStateName(suggestionsStateList[nextIndex].stateName);
  //       return nextIndex;
  //     });
  //   }

  //   if (e.key === "ArrowUp") {
  //     e.preventDefault();
  //     setSelectedIndexState((prev) => {
  //       const prevIndex = prev > 0 ? prev - 1 : suggestionsStateList.length - 1;
  //       setSearchStateName(suggestionsStateList[prevIndex].stateName);
  //       return prevIndex;
  //     });
  //   }

  //   if (e.key === "Enter") {
  //     e.preventDefault();

  //     if (
  //       selectedIndexState >= 0 &&
  //       selectedIndexState < suggestionsStateList.length
  //     ) {
  //       const selectedState = suggestionsStateList[selectedIndexState];
  //       if (selectedState) {
  //         setSearchStateName(selectedState.stateName);
  //         setShowDropdownState(false);
  //         setSelectedIndexState(-1);

  //         let state = suggestionsStateList.find(
  //           (item: any) => item.stateName === selectedState.stateName
  //         );

  //         if (!state) {
  //           return toastAlert("error", "State not found!");
  //         }
  //       }
  //     }
  //   }
  // };

  const handleKeyDownState = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndexState((prev) =>
        Math.min(prev + 1, suggestionsStateList.length - 1)
      );
      setShowDropdownState(true);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndexState((prev) => Math.max(prev - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (selectedIndexState >= 0 && suggestionsStateList[selectedIndexState]) {
        handleSelectStateSuggestion(
          suggestionsStateList[selectedIndexState].stateName
        );
      } else if (suggestionsStateList.length === 1) {
        handleSelectStateSuggestion(suggestionsStateList[0].stateName);
      }
    } else if (e.key === "Escape") {
      setShowDropdownState(false);
      setSelectedIndexState(-1);
    }
  };
  const handleKeyDownCity = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((prev) =>
        Math.min(prev + 1, suggestionsCityList.length - 1)
      );
      setShowDropdown(true);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex((prev) => Math.max(prev - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (selectedIndex >= 0 && suggestionsCityList[selectedIndex]) {
        handleSelectCitySuggestion(suggestionsCityList[selectedIndex].cityName);
      } else if (suggestionsCityList.length === 1) {
        handleSelectCitySuggestion(suggestionsCityList[0].cityName);
      }
    } else if (e.key === "Escape") {
      setShowDropdown(false);
      setSelectedIndex(-1);
    }
  };
  return (
    <div className="py-6 mb-6 bg-pageBackground/0">
      {/* Search Bar */}
      <div className="mb-6 px-2 md:px-0">
        <div className="flex gap-2 lg:gap-8 flex-col sm:flex-row justify-between  mb-4">
          <div className="relative mt-1 min-w-80 w-full sm:w-1/2">
            <div className="relative w-full bg-white rounded-lg ">
              <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                // placeholder="Search By Item Name, Brand Name, Model Name, Serial No., Condition"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="relative z-10 pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:none   w-full focus:noneoutline-none focus:outline-none focus:ring-0 focus:border-primary"
              />
              {!searchQuery && (
                <div className="absolute z-0 left-10 top-1/2 -translate-y-1/2 text-black/40 min-w-[80%] flex gap-2 overflow-hidden h-6">
                  Search By
                  {/* <div className="stage"> */}
                  {/* <div className="text-rotate">
                    <div className="face1">"Item Name"</div>
                    <div className="face2">"Brand Name"</div>
                    <div className="face3">"Model Name"</div>
                    <div className="face4">"Serial No."</div>
                    <div className="face5">Condition</div>
                  </div> */}
                  <span className="text-rotate  duration-25000">
                    <span>
                      <span>Item Name</span>
                      <span>Brand Name</span>
                      <span>Model Name</span>
                      <span>Serial No.</span>
                      <span>Condition</span>
                    </span>
                  </span>
                  {/* </div> */}
                </div>
              )}
            </div>
          </div>

          {/* <div className=""> */}
          <div className="flex flex-wrap justify-end items-center sm:w-1/2 md:w-full flex-row gap-x-2 relative z-10">
            <div className="flex-1 md:flex-0">
              <CustomReactSelect
                items={activityTypeList}
                placeholder="Activity Type"
                bindValue="id"
                bindName="activityTypeName"
                className="w-full md:w-48 mt-0 md:mt-0"
                onChange={(value) => {
                  setActivityTypeId(value ? value.id : null);
                  setFilter({
                    ...filter,
                    activityTypeID: value ? value.id : null,
                  });

                  // Reset category when activity type changes
                  setCategoryId(null);
                  setFilter((prev) => ({
                    ...prev,
                    itemCategoryID: null,
                  }));

                  // Load categories for selected activity type
                  if (value?.id) {
                    getCategortList(value.id);
                  } else {
                    setCategoryList([]);
                  }
                }}
                value={activityTypeId}
                isClearable
              />
            </div>
            <div className="flex-1 md:flex-0">
              <CustomReactSelect
                items={categoryList}
                placeholder="Category"
                bindValue="id"
                bindName="itemCategoryName"
                className="w-full md:w-48 mt-0 md:mt-0"
                onChange={(value) => {
                  setCategoryId(value ? value.id : null);
                  setFilter({
                    ...filter,
                    itemCategoryID: value ? value.id : null,
                  });
                }}
                value={categoryId}
                isClearable
                disabled={!activityTypeId}
              />
            </div>

            <div className="relative">
              <div
                className="tooltip tooltip-left bg-white rounded-lg  justify-center  hover:bg-gray-50 border-stroke-color border flex flex-end mt-0 md:mt-0"
                data-tip="Filter by Location"
              >
                <CustomButton
                  className="flex px-3 h-9 text-primary normal-case bg-transparent border  border-stroke-color font-extrabold items-center gap-2"
                  onClick={() => setShowColumnsDropdown(true)}
                >
                  <GrLocation className="text-primary text-lg" />
                  {(displayedCity || displayedState || displayedCountry) && (
                    <CustomText className="text-primary font-semibold hidden md:block">
                      {[displayedCountry, displayedState, displayedCity]
                        .filter(Boolean)
                        .join(", ")}
                    </CustomText>
                  )}
                </CustomButton>
              </div>

              {showColumnsDropdown && (
                <div className="absolute right-0 top-full w-80  mt-1  z-50">
                  <div className="dropdown-content menu bg-white rounded-box  w-full gap-2 py-4 px-6  shadow z-100  border border-stroke-color">
                    <button
                      className="btn btn-xs btn-circle btn-ghost absolute right-2 top-2 text-red-500 text-lg"
                      onClick={() => setShowColumnsDropdown(false)}
                      type="button"
                    >
                      <IoMdClose />
                    </button>

                    <div className="space-y-3 sm:space-y-0 mt-2 md:flex gap-3  ">
                      {/* Country */}
                      <div className="w-full relative">
                        <label className="text-xs text-gray-600">Country</label>
                        <CustomInput
                          placeholder="Search Country..."
                          value={searchCountryName}
                          onChange={handleSearchCountry}
                          onKeyDown={handleKeyDownCountry}
                          className="w-full"
                        />
                        {showDropdownCountry &&
                          suggestionsCountryList.length > 0 && (
                            <ul className="absolute z-30 right-0  w-auto   bg-white border border-stroke-color rounded-md mt-1 overflow-y-auto max-h-40">
                              {suggestionsCountryList.map(
                                (item: any, index: number) => (
                                  <li
                                    key={index}
                                    className={`p-2 text-sm cursor-pointer hover:bg-gray-700 hover:text-white ${selectedIndexCountry === index
                                      ? "bg-primary text-white"
                                      : ""
                                      }`}
                                    onMouseDown={() =>
                                      handleSelectCountrySuggestion(
                                        item.countryName
                                      )
                                    }
                                  >
                                    {item.countryName}
                                  </li>
                                )
                              )}
                            </ul>
                          )}
                      </div>

                      {/* State */}
                      {/* <div className=" relative w-full">
                        <label className="text-xs text-gray-600">State</label>
                        <CustomInput
                          placeholder="Search State..."
                          value={searchStateName}
                          onChange={handleSearchState}
                          onKeyDown={handleKeyDownState}
                          className="w-full"
                        />
                        {showDropdownState &&
                          suggestionsStateList.length > 0 && (
                            <ul className="absolute z-30 w-auto  md:w-55 right-2 bg-white border border-stroke-color rounded-md mt-1 overflow-y-auto max-h-40">
                              {suggestionsStateList.map(
                                (item: any, index: number) => (
                                  <li
                                    key={index}
                                    className={`p-2 text-sm cursor-pointer hover:bg-gray-700 hover:text-white ${selectedIndexState === index
                                      ? "bg-primary text-white"
                                      : ""
                                      }`}
                                    onMouseDown={() =>
                                      handleSelectStateSuggestion(
                                        item.stateName
                                      )
                                    }
                                  >
                                    {item.stateName}
                                  </li>
                                )
                              )}
                            </ul>
                          )}
                      </div> */}

                      {/* City */}
                      {/* <div className="w-full">
                        <label className="text-xs text-gray-600">City</label>
                        <CustomInput
                          placeholder="Search City..."
                          value={searchCityName}
                          onChange={handleSearchCity}
                          onKeyDown={handleKeyDownCity}
                          className="w-full"
                        />
                        {showDropdown && suggestionsCityList.length > 0 && (
                          <ul className="absolute z-30 right-4 w-64 bg-white border border-stroke-color rounded-md mt-1 overflow-y-auto max-h-40">
                            {suggestionsCityList.map(
                              (item: any, index: number) => (
                                <li
                                  key={index}
                                  className={`p-2 text-sm cursor-pointer hover:bg-gray-700 hover:text-white ${selectedIndex === index
                                    ? "bg-primary text-white"
                                    : ""
                                    }`}
                                  onMouseDown={() =>
                                    handleSelectCitySuggestion(item.cityName)
                                  }
                                >
                                  {item.cityName}
                                </li>
                              )
                            )}
                          </ul>
                        )}
                      </div> */}
                    </div>
                    {/* Clear Filters */}
                    <div className="flex justify-end">
                      <CustomButton
                        className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg"
                        onClick={() => {
                          // Clear selected locations
                          setSelectedCountry("");
                          setSearchCountryName("");
                          setSelectedState("");
                          setSearchStateName("");
                          setSelectedCity("");
                          setSearchCityName("");
                          setSelectedState("");
                          setSelectedCity("");
                          setDisplayedCountry("");
                          setDisplayedState("");
                          setShowColumnsDropdown(false);
                          setDisplayedCity("");
                          // Clear filters
                          setTempFilters({
                            countryID: null,
                            stateID: null,
                            cityID: null,
                          });
                          setFilter({
                            ...filter,
                            countryID: null,
                            stateID: null,
                            cityID: null,
                          });
                        }}
                      >
                        Clear
                      </CustomButton>

                      {/* apply */}
                      <div className="ml-2">
                        <CustomButton
                          className="bg-primary hover:bg-primary-dark text-white px-4 py-2 rounded-lg"
                          onClick={handleApplyFilters}
                        >
                          Apply
                        </CustomButton>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {(displayedCity || displayedState || displayedCountry) && (
            <div className="flex">
              <div className="bg-white px-2 border border-primary rounded-2xl md:hidden z-10">
                <CustomText className="text-primary font-semibold">
                  {[displayedCountry, displayedState, displayedCity]
                    .filter(Boolean)
                    .join(", ")}
                </CustomText>
              </div>
            </div>
          )}
          {/* </div> */}
        </div>
      </div>

      {/* Equipment Cards Grid */}
      {itemList.length > 0 && (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-6 mx-3 sm:mx-0">
            {itemList.map((equipment: any) => (
              <EquipmentCard
                key={equipment.id}
                equipment={equipment}
                onViewDetails={handleViewDetails}
                type="browse"
              />
            ))}
          </div>
          <div className="my-5 mx-3">
            <Pagination
              totalCount={totalCount}
              limit={limit}
              page={page}
              onPageChange={onPageChange}
              onLimitChange={onLimitChange}
              showSelectLimit={false}
            />
          </div>
        </>
      )}

      {/* Empty State */}
      {itemList.length === 0 && (
        <div className="text-center py-12">
          <div className="text-gray-500 text-lg mb-2">No equipment found</div>
          <div className="text-gray-400 text-sm">
            {searchQuery
              ? "Try adjusting your search terms"
              : `No equipment in status`}
          </div>
        </div>
      )}

      {/* Contribution Detail Modal */}
      {showViewDetailModal && selectedEquipment && (
        <div
          id="my_modal"
          className="modal modal-open"
          ref={showViewDetailModalRef}
        >
          <div className="modal-box w-full max-w-7xl ">
            <ContributionDetailModal
              onClose={handleCloseDetailModal}
              equipment={selectedEquipment}
              type="browse"
              getMyBrouseItemsList={getMyBrowseItemsList}
            />
          </div>
        </div>
      )}
    </div>
  );
}

export default BrowseItemList;
