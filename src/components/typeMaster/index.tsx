import CustomButton from '@/commonUI/Button';
import React, { useState } from 'react'
import { FiPlus, FiSearch } from 'react-icons/fi';
import Category from './itemCategory';
import ActivityType from './activityType';
import { HiPlus } from 'react-icons/hi';
export default function index(props: any) {
    const [activeTab, setActiveTab] = useState("activityType");
    const [showCategoryModal, setShowCategoryModal] = useState(false);
    const [showActivityModal, setShowActivityModal] = useState(false);


    const tabOptions = [
        { id: "activityType", label: "Activity Type" },
        { id: "itemCategory", label: "Item Category" },

    ];
    const renderActiveComponent = () => {
        switch (activeTab) {
            case "activityType":
                return <ActivityType permission={props.permission} showActivityModal={showActivityModal} setShowActivityModal={setShowActivityModal} />;
            case "itemCategory":
                return <Category permission={props.permission} showCategoryModal={showCategoryModal} setShowCategoryModal={setShowCategoryModal} />;
            default:
                return <Category permission={props.permission} showCategoryModal={showCategoryModal} setShowCategoryModal={setShowCategoryModal} />;
        }
    };
    const handleTabChange = (tabId: string) => {
        setActiveTab(tabId);
    };
    return (
        <div className="">
            <div className="mx-auto">
                {/* Header with Tabs and Create Button */}
                <div  className="-mb-13 mt-3 flex flex-col gap-4 md:flex-row lg:flex-row md:justify-between items-start">
                    {/* Tabs */}
                    <div className="flex gap-0 space-x-0 relative z-10  md:border bg-white border-gray-200 rounded-lg pt-1 px-3 sm:px-0 overflow-x-auto">
                        {tabOptions.map((tab) => (
                            <div className="border-b-4 border-primary">
                            <button
                                key={tab.id}
                                onClick={() => handleTabChange(tab.id)}
                                className={`px-4 md:px-6 lg:px-6 py-2 font-medium transition-colors cursor-pointer rounded-b-none! first:rounded-l-lg last:rounded-r-lg ${activeTab === tab.id
                                    ? "bg-primary text-white rounded-lg"
                                    : "bg-white text-gray-600 hover:bg-gray-200 hover:rounded-lg"
                                    }`}
                            >
                                {tab.label}
                            </button>
                            </div>
                        ))}
                    </div>
                    {/* <CustomButton onClick={() => activeTab === "itemCategory" ? setShowCategoryModal(true) : setShowActivityModal(true)}>
                        <HiPlus size={18} /> 
                        {activeTab === "itemCategory" ? "Add Item Category" : "Add Activity Type"}
                    </CustomButton> */}

                    {/* <button className='btn btn-primary text-white rounded-lg border-0 shadow-none text-sm' onClick={() => activeTab === "itemCategory" ? setShowCategoryModal(true) : setShowActivityModal(true)}> */}
                    {/* </button> */}

                    {/* Create Contribution Button */}
                    {/* {permission?.add && ( */}
                    {/* <CustomButton
              className="bg-primary text-white hover:bg-primary/90 flex items-center gap-2"
            //   onClick={handleCreateContribution}
            >
              <FiPlus className="w-4 h-4" />
              Create Contribution
            </CustomButton> */}
                    {/* )} */}
                </div>

                {/* Search Bar */}

                {renderActiveComponent()}
            </div>
        </div>
    )
}
