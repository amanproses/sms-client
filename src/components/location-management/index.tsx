"use client";

import React, { useState } from "react";
import CustomTab from "@/commonUI/Tab";
import CustomButton from "@/commonUI/Button";
import CountryComponent from "./country";
import StateComponent from "./state";
import CityComponent from "./city";
import LocationComponent from "./location";
import CountryForm from "./country/countryForm";
import CityForm from "./city/cityForm";
import LocationForm from "./location/locationForm";
import StateForm from "./state/stateForm";

function LocationManagement( props: any) {
  const [activeTab, setActiveTab] = useState("country");
  const [showModal, setShowModal] = useState(false);
  const [modalData, setModalData] = useState(null);
  const [isView, setIsView] = useState(false);
  const [isEdit, setIsEdit] = useState(false);

  const tabOptions = [
    { id: "country", label: "Country" },
    // { id: "state", label: "State" },
    // { id: "city", label: "City" },
    // { id: "location", label: "Location" },
  ];

  const handleTabChange = (tabId: string) => {
    setActiveTab(tabId);
  };

  const getAddButtonText = () => {
    switch (activeTab) {
      case "country":
        return "Add Country";
      case "state":
        return "Add State";
      case "city":
        return "Add City";
      // case "location":
      //   return "Add Location";
      default:
        return "Add";
    }
  };

  const handleFormAction = (action: string, data: any) => {
    setModalData(data);
    setIsView(action === "View");
    setIsEdit(action === "Edit");
    setShowModal(true);
  };

  const renderActiveComponent = () => {
    switch (activeTab) {
      case "country":
        return <CountryComponent permission={props.permission} />;
      case "state":
        return <StateComponent permission={props.permission}/>;
      case "city":
        return <CityComponent permission={props.permission} />;
      // case "location":
      //   return <LocationComponent  permission={props.permission} />;
      default:
        return <CountryComponent />;
    }
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setModalData(null);
    setIsView(false);
    setIsEdit(false);
  };

  return (
    <div className="p-0 bg-pageBackground/0">
      {/* Header with Tabs and Add Button */}
      <div className="-mb-13 mt-3 flex flex-col gap-4 md:flex-row lg:flex-row md:justify-between items-start ">
      <div className="flex gap-0 space-x-0 relative z-10  md:border  bg-white border-gray-200 rounded-lg pt-1 px-3 sm:px-0 overflow-x-auto">
          {tabOptions.map((tab) => (
            <div className="border-b-4 border-primary">
            <button
              key= {handleTabChange(tab.id) as any}
              onClick={() => handleTabChange(tab.id)}
              className={`px-4 md:px-6 lg:px-6 py-2 rounded-lg rounded-b-none! font-medium transition-colors cursor-pointer ${
                activeTab === tab.id
                  ? "bg-primary text-white rounded-lg"
                  : "bg-white text-primary hover:bg-gray-200 hover:rounded-lg"
              }`}
            >
              {tab.label}
            </button>
            </div>
          ))}
        </div>
        
        
      </div>

      {/* Active Component */}
      <div className="z-0">
        {renderActiveComponent()}
      </div>

      
    </div>
  );
}

export default LocationManagement;
