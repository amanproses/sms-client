"use client";

import React, { useRef, useState } from "react";
import { usePageTitle } from "@/context/pageTitleContext";
import { useEffect } from "react";
import CustomButton from "@/commonUI/Button";
import { FiPlus, FiSearch } from "react-icons/fi";
import EquipmentCard from "./components/EquipmentCard";
import CreateContributionModal from "./components/CreateContributionModal";
import ContributionDetailModal from "./components/ContributionDetailModal";
import Pagination from "../commonGrid/components/pagination";
import { handleServerError } from "@/utils/helpers";
import api from "@/utils/api";
import CustomInputIcon from "@/commonUI/InputWithIcon";
import { useParams, useSearchParams } from "next/navigation";
import router from "next/navigation";

function MyContributions(props: any) {
  const [activeTab, setActiveTab] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const showModalRef = useRef<HTMLDivElement>(null);
  const showViewDetailModalRef = useRef<HTMLDivElement>(null);

  const [showModal, setShowModal] = useState(false);
  const [showViewDetailModal, setShowViewDetailModal] = useState(false);
  const [selectedEquipment, setSelectedEquipment] = useState<any>(null);
  const [filter, setFilter] = useState({ value: null, label: null });
  const [totalCount, setTotalCount] = useState(0);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState<number>(30);
  const [contributionList, setContributionList] = useState<any[]>([]);
  const [allItemCount, setAllItemCount] = useState(0);
  const [availableCount, setAvailableCount] = useState(0);
  const [unAvailableCount, setUnAvailableCount] = useState(0);
  const [draftCount, setDraftCount] = useState(0);
  const [modalOpenedOnce, setModalOpenedOnce] = useState(false);

  const showModalOpen = () => setShowModal(true);
  const showModalClose = () => setShowModal(false);

  const showViewDetailModalOpen = () => setShowViewDetailModal(true);
  const showViewDetailModalClose = () => setShowViewDetailModal(false);

  const tabOptions = [
    { id: "All", label: "All", count: allItemCount },
    {
      id: "Available/Reserved",
      label: "Available/Reserved",
      count: availableCount,
    },
    { id: "Unavailable", label: "Unavailable", count: unAvailableCount },
    { id: "Draft", label: "Draft", count: draftCount },
  ];
  const searchParams = useSearchParams();

  useEffect(() => {
    // const urlParams = new URLSearchParams(window.location.search);
    const openCreate = searchParams.get("openCreate");
    if (openCreate === "true") {
      showModalOpen();
    }
  }, []);

  const removeQueryParam = () => {
    window.history.replaceState({}, "", window.location.pathname);
  };

  useEffect(() => {
    getMyContributionList();
  }, [page, limit, activeTab, searchQuery, filter]);

  const getMyContributionList = async () => {
    try {
      let payload: any = {};
      if (searchQuery.length > 2) {
        payload.search = searchQuery;
      }
      const apiRes = await api.get("/item/myContribution", {
        params: {
          filters: JSON.stringify({
            ...payload,
            type: activeTab,
          }),
          limit: limit,
          page: page,
        },
      });

      const result = apiRes?.data?.data;
      if (result) {
        constModalOpenCondition(result.itemList.count);
        setTotalCount(result.itemList.count);
        setContributionList(result.itemList.rows);
        setAllItemCount(result.findAllCount);
        setAvailableCount(result.findAvailableCount);
        setUnAvailableCount(result.findUnAvailableCount);
        setDraftCount(result.findDraftCount);
      }
    } catch (error) {
      handleServerError(error);
    }
  };

  const constModalOpenCondition = (count: number) => {
    if (!modalOpenedOnce) {
      showModalOpen();
      setModalOpenedOnce(true);
    }
  };

  const handleViewDetails = (equipmentId: string) => {
    const equipment = contributionList.find((item) => item.id === equipmentId);
    if (equipment) {
      setSelectedEquipment(equipment);
      showViewDetailModalOpen();
    }
  };

  const handleCloseDetailModal = () => {
    showViewDetailModalClose();
    setSelectedEquipment(null);
  };

  const handleTabChange = (tabId: string) => {
    setActiveTab(tabId);
  };

  // const getFilteredData = () => {
  //   let filteredData = contributionList.filter((item) => {
  //     const matchesSearch = item.itemName
  //       .toLowerCase()
  //       .includes(searchQuery.toLowerCase());
  //     //  || item.location.toLowerCase().includes(searchQuery.toLowerCase());

  //     switch (activeTab) {
  //       case "Available/Reserved":
  //         return (
  //           (item.status === "Available" || item.status === "Reserved") &&
  //           matchesSearch
  //         );
  //       case "Unavailable":
  //         return (
  //           (item.status === "Claimed" ||
  //             item.status === "Expired" ||
  //             item.status === "Withdrawn") &&
  //           matchesSearch
  //         );
  //       case "Draft":
  //         return item.status === "Draft" && matchesSearch;
  //       default:
  //         return matchesSearch;
  //     }
  //   });

  //   return filteredData;
  // };

  // const filteredEquipment = getFilteredData();

  const handleCreateContribution = () => {
    showModalOpen();
  };

  const handleCloseModal = () => {
    showModalClose();
    setSelectedEquipment(null);
    getMyContributionList();
    removeQueryParam();
  };

  const onPageChange = (page: number) => {
    setPage(page);
  };

  const onLimitChange = (newLimit: any) => {
    setLimit(newLimit);
    setPage(1); // Reset to first page when limit changes
  };

  return (
    <>
      <div className="py-6 bg-pageBackground/0">
        {/* px-4 sm:px-6 lg:px-6 */}
        <div className="mx-auto">
          {/* Header with Tabs and Create Button */}
          <div className=" md:flex items-center justify-between gap-4 mb-6">
            {/* Tabs */}
            <div className="flex gap-0 space-x-0 relative z-10  md:border  border-gray-200 rounded-lg pt-1 px-3 sm:px-0 overflow-x-auto">
              <div className="flex gap-0border-b-4 border-primary bg-white rounded-lg">
                {tabOptions.map((tab, index) => (
                  <div className="border-b-4 border-primary " key={index}>
                    <button
                      key={tab.id}
                      onClick={() => handleTabChange(tab.id)}
                      className={`px-3 md:px-6 lg:px-6 py-2 font-medium transition-colors cursor-pointer rounded-lg rounded-b-none! first:rounded-l-lg last:rounded-r-lg flex gap-3 items-center ${
                        activeTab === tab.id
                          ? "bg-primary text-white rounded-lg"
                          : "bg-white text-primary hover:bg-gray-200 hover:rounded-lg"
                      }`}
                    >
                      {tab.label}
                      <span
                        className={`badge badge-md px-1 rounded-lg ${
                          activeTab === tab.id
                            ? "bg-white text-primary"
                            : "bg-primary text-white"
                        }`}
                      >
                        {tab.count}
                      </span>
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Create Contribution Button */}
            <div className=" flex justify-end items-center mt-4 md:mt-0">
              {props?.permission?.add && (
                <CustomButton
                  className="flex items-center gap-2"
                  onClick={handleCreateContribution}
                >
                  <FiPlus className="w-4 h-4" />
                  Create Contribution
                </CustomButton>
              )}
            </div>
          </div>

          {/* Search Bar */}
          <div className="mb-6 mx-3 md:mx-0">
            <div className="relative w-full  md:max-w-md ">
              {/* <FiSearch className="absolute left-3   top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" /> */}
              {/* <CustomInputIcon
                type="text"
                iconPosition="left"
                icon={<FiSearch  className="text-gray-400 w-4 h-4"/>}
                placeholder="Search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full"
              /> */}
              <div className="relative max-w-sm  rounded-lg  bg-white   ">
                <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4 " />
                <input
                  type="text"
                  placeholder="Search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="relative z-10 pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:none w-full md:w-96  focus:noneoutline-none focus:outline-none focus:ring-0 focus:border-primary"
                />
              </div>
            </div>
          </div>

          {/* Equipment Cards Grid */}

          {contributionList.length > 0 && (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-6 mx-3 md:mx-0">
                {contributionList.map((equipment: any, index: number) => (
                  <EquipmentCard
                    equipment={equipment}
                    onViewDetails={handleViewDetails}
                    key={index}
                    getMyContributionList={getMyContributionList}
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
          {contributionList.length === 0 && (
            <div className="text-center py-12">
              <div className="text-gray-500 text-lg mb-2">Item not found</div>
              <div className="text-gray-400 text-sm">
                {searchQuery
                  ? "Try adjusting your search terms"
                  : `No items in ${activeTab} status`}
              </div>
            </div>
          )}
        </div>
      </div>
      {/* Create Contribution Modal */}

      {showModal && (
        <div id="my_modal" className="modal modal-open" ref={showModalRef}>
          <div className="modal-box w-full max-w-[96vw] max-h-[90vh]">
            <CreateContributionModal
              data={selectedEquipment}
              onClose={handleCloseModal}
              getMyContributionList={getMyContributionList}
            />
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
              type="MyItem"
              cretaeOpenModal={handleCreateContribution}
              setSelectedEquipment={setSelectedEquipment}
              getMyContributionList={getMyContributionList}
            />
          </div>
        </div>
      )}
    </>
  );
}

export default MyContributions;
