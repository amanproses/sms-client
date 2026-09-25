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
import { IoMdOptions } from "react-icons/io";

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

  const [showFilterDropdown, setShowFilterDropdown] = useState(false);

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

  useEffect(() => {
    // debugger
    getMyBrouseItemsList();
    // debugger
  }, [page, limit, searchQuery, filter]);

  const getMyBrouseItemsList = async () => {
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
            // city: filter.city,
          }),
          limit: limit,
          page: page,
          // filters: searchQuery,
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
    getMyBrouseItemsList();
    getCategortList();
    // getLocationList();
  }, []);

  // API Call with Debounce Effect
  useEffect(() => {
    if (!searchCityName) {
      setSuggestionsCityList([]);
      return;
    }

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

  // API Call with Debounce Effect
  useEffect(() => {
    if (!searchCountryName) {
      setSuggestionsCountryList([]);
      return;
    }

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

    const delayDebounce = setTimeout(async () => {
      getLocationList();
    }, 1000);

    return () => clearTimeout(delayDebounce);
  }, [searchLocation]);

  const getCategortList = async () => {
    try {
      const apiRes = await api.get("/item-category/getActiveItemCategory");
      const result = apiRes?.data?.data;
      if (result) {
        setCategoryList(result);
      }
    } catch (error) {
      handleServerError(error);
    }
  };

  const getLocationList = async () => {
    try {
      // console.log(searchLocation, "searchLocationnnnnnnnnnnnn");
      const apiRes = await api.get("/city/getAllLocation", {
        params: {
          name: searchLocation,
        },
      });
      const result = apiRes?.data?.data;

      let locationArr: any = [];
      // console.log(result, "resultresult");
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

    setSearchCityName(value);
    setShowDropdown(true);
    setSelectedIndex(-1); // Reset selection

    if (value.trim() !== "") {
      setShowDropdown(true); //  Show dropdown only if query is not empty
    } else {
      setShowDropdown(false);
      setSuggestionsCityList([]);
      setFilter({ ...filter, cityID: null }); //  Hide dropdown if query is empty
    }
  };

  // Handle input change
  const handleSearchCountry = (e: any) => {
    const value = e.target.value;

    setSearchCountryName(value);
    setShowDropdownCountry(true);
    setSelectedIndexCountry(-1); // Reset selection

    if (value.trim() !== "") {
      setShowDropdownCountry(true); //  Show dropdown only if query is not empty
    } else {
      setShowDropdownCountry(false);
      setSuggestionsCountryList([]);
      setFilter({ ...filter, countryID: null }); //  Hide dropdown if query is empty
    }
  };

  // Handle selecting a suggestion
  const handleSelectCitySuggestion = async (suggestion: any) => {
    setSearchCityName(suggestion);
    setShowDropdown(false);
    setSelectedIndex(-1); // Reset selection

    let searchCity: any = suggestionsCityList?.find(
      (item: any) => item.cityName === suggestion,
    );

    if (searchCity) {
      setFilter({ ...filter, cityID: searchCity.id });
    }
  };

  const handleSelectCountrySuggestion = async (suggestion: any) => {
    setSearchCountryName(suggestion);
    setShowDropdownCountry(false);
    setSelectedIndexCountry(-1); // Reset selection

    let searchCountry: any = suggestionsCountryList?.find(
      (item: any) => item.countryName === suggestion,
    );

    if (searchCountry) {
      setFilter({ ...filter, countryID: searchCountry.id });
    }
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
            (item: any) => item.cityName === selectedCity.cityName,
          );

          if (!city) {
            return toastAlert("error", "City not found!");
          }
        }
      }
    }
  };

  // Handle keyboard navigation
  const handleKeyDownCountry = async (e: any) => {
    if (suggestionsCountryList.length === 0) return;

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndexCountry((prev) => {
        const nextIndex =
          prev < suggestionsCountryList.length - 1 ? prev + 1 : 0;
        setSearchCountryName(suggestionsCountryList[nextIndex].countryName); // ✅ Update input field
        return nextIndex;
      });
    }

    if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndexCountry((prev) => {
        const prevIndex =
          prev > 0 ? prev - 1 : suggestionsCountryList.length - 1;
        setSearchCountryName(suggestionsCountryList[prevIndex].countryName); // ✅ Update input field
        return prevIndex;
      });
    }

    if (e.key === "Enter") {
      e.preventDefault(); // Prevent form submission

      if (
        selectedIndexCountry >= 0 &&
        selectedIndexCountry < suggestionsCountryList.length
      ) {
        const selectedCountry = suggestionsCountryList[selectedIndexCountry];
        if (selectedCountry) {
          setSearchCountryName(selectedCountry.countryName); // ✅ Ensure `selectedCountry` exists
          setShowDropdownCountry(false);
          setSelectedIndexCountry(-1);

          let country = suggestionsCountryList.find(
            (item: any) => item.countryName === selectedCountry.countryName,
          );

          if (!country) {
            return toastAlert("error", "Country not found!");
          }
        }
      }
    }
  };

  const handleFilter = () => {
    setShowFilterDropdown((prev: any) => !prev);
    // getMyBrouseItemsList();
  };

  return (
    <div className="py-6 bg-pageBackground">
      <div className="mx-auto">
        {/* Search Bar */}
        <div className="mb-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-center mb-4">
            <div className="relative w-3xl flex gap-2">
              <div className="flex justify-center items-center gap-2 w-3xl">
                <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input
                  type="text"
                  placeholder="Search By Item Name, Brand Name, Model Name, Serial No., Condition"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                />
              </div>
              {/* <div
                className="bg-primary p-2 rounded-md flex items-center justify-center"
                onClick={() => handleFilter()}
              >
                <IoMdOptions size={25} className="cursor-pointer text-white" />
              </div>
              {showFilterDropdown && (
                <div className="absolute bg-white border border-gray-300 w-3xl rounded-lg shadow-lg p-4 mt-12 z-20">
                  <div className="flex flex-col gap-4">
                    <div className="flex flex-col md:flex-row md:items-center md:gap-4">
                      <label className="block mb-2 font-medium">Category</label>
                    <div>
                      <CustomReactSelect
                        items={categoryList}
                        placeholder="Category"
                        bindValue="id"
                        bindName="itemCategoryName"
                        className="w-full md:w-48 mt-4 md:mt-0"
                        onChange={(value) => {
                          setCategoryId(value ? value.id : null);
                          setFilter({
                            ...filter,
                            itemCategoryID: value ? value.id : null,
                          });
                        }}
                        value={categoryId}
                        isClearable
                      />
                    </div>
                    </div>
                  </div>
                </div>
              )} */}
            </div>
            <div className="flex flex-col md:flex-row md:items-center md:gap-4">
              <div className="relative flex gap-4">
                <div>
                  <CustomReactSelect
                    items={categoryList}
                    placeholder="Category"
                    bindValue="id"
                    bindName="itemCategoryName"
                    className="w-full md:w-60 mt-4 md:mt-0"
                    onChange={(value) => {
                      setCategoryId(value ? value.id : null);
                      setFilter({
                        ...filter,
                        itemCategoryID: value ? value.id : null,
                      });
                    }}
                    value={categoryId}
                    isClearable
                  />
                </div>

                <div>
                  <CustomInput
                    placeholder="Search Country..."
                    className="!w-60"
                    // className="w-full bg-transparent border border-gray-700 p-2 rounded-md"
                    value={searchCountryName}
                    onChange={(e) => handleSearchCountry(e)}
                    onKeyDown={handleKeyDownCountry} // Add keyboard handling
                  />
                  {showDropdownCountry && suggestionsCountryList.length > 0 && (
                    <ul className="absolute z-20 right-0 w-full bg-white border border-gray-700 rounded-md mt-1  overflow-y-auto max-h-56">
                      {suggestionsCountryList.map(
                        (item: any, index: number) => (
                          <li
                            key={index}
                            className={`p-2 cursor-pointer hover:bg-gray-700 hover:text-white ${
                              selectedIndexCountry === index
                                ? "bg-primary text-white"
                                : ""
                            }`}
                            onClick={() =>
                              handleSelectCountrySuggestion(item.countryName)
                            }
                            onMouseDown={() =>
                              handleSelectCountrySuggestion(item.countryName)
                            } // Use onMouseDown instead of onClick
                          >
                            {item.countryName}
                          </li>
                        ),
                      )}
                    </ul>
                  )}
                </div>

                <div>
                  <CustomInput
                    placeholder="Search City..."
                    className="!w-60"
                    // className="w-full bg-transparent border border-gray-700 p-2 rounded-md"
                    value={searchCityName}
                    onChange={(e) => handleSearchCity(e)}
                    onKeyDown={handleKeyDown} // Add keyboard handling
                  />
                  {showDropdown && suggestionsCityList.length > 0 && (
                    <ul className="absolute z-20 right-0 w-full bg-white border border-gray-700 rounded-md mt-1  overflow-y-auto max-h-56">
                      {suggestionsCityList.map((item: any, index: number) => (
                        <li
                          key={index}
                          className={`p-2 cursor-pointer hover:bg-gray-700 hover:text-white ${
                            selectedIndex === index
                              ? "bg-primary text-white"
                              : ""
                          }`}
                          onClick={() =>
                            handleSelectCitySuggestion(item.cityName)
                          }
                          onMouseDown={() =>
                            handleSelectCitySuggestion(item.cityName)
                          } // Use onMouseDown instead of onClick
                        >
                          {item.cityName}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                {/* <LocationSearch
                  locationList={locationList}
                  searchLocation={searchLocation}
                  setSearchLocation={setSearchLocation}
                  selectedLocation={selectedLocation}
                  setSelectedLocation={setSelectedLocation}
                  showDropdownLocation={showDropdownLocation}
                  setShowDropdownLocation={setShowDropdownLocation}
                  filter={filter}
                  setFilter={setFilter}
                /> */}
              </div>
            </div>
          </div>
        </div>

        {/* Equipment Cards Grid */}
        {itemList.length > 0 && (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-6">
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
      </div>

      {/* Contribution Detail Modal */}
      {showViewDetailModal && selectedEquipment && (
        <div
          id="my_modal"
          className="modal modal-open"
          ref={showViewDetailModalRef}
        >
          <div className="modal-box w-full max-w-5xl">
            <ContributionDetailModal
              onClose={handleCloseDetailModal}
              equipment={selectedEquipment}
              type="browse"
              getMyBrouseItemsList={getMyBrouseItemsList}
            />
          </div>
        </div>
      )}
    </div>
  );
}

export default BrowseItemList;
