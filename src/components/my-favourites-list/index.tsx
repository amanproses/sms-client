"use client";

import CustomButton from "@/commonUI/Button";
import api from "@/utils/api";
import { handleServerError } from "@/utils/helpers";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { FiSearch } from "react-icons/fi";
import Pagination from "../commonGrid/components/pagination";
import FavouriteContributionDetailModal from "./components/FavouriteContributionDetailModal";
import FavouriteEquipmentCard from "./components/FavouriteEquipmentCard";

function MyFavouritesList() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [filter, setFilter] = useState({ value: null, label: null });

  const showViewDetailModalRef = useRef<HTMLDivElement>(null);

  const [showViewDetailModal, setShowViewDetailModal] = useState(false);
  const [selectedEquipment, setSelectedEquipment] = useState<any>(null);
  const [totalCount, setTotalCount] = useState(0);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState<number>(40);
  const [itemList, setItemList] = useState<any>([]);

  const showViewDetailModalOpen = () => setShowViewDetailModal(true);
  const showViewDetailModalClose = () => setShowViewDetailModal(false);

  const conditionOptions = [
    { value: "all", label: "All" },
    { value: "new", label: "New" },
    { value: "likeNew", label: "Like New" },
    { value: "good", label: "Good" },
    { value: "fair", label: "Fair" },
    { value: "needRepair", label: "Need Repair" },
  ];

  const locationOptions = [
    { value: "all", label: "All" },
    { value: "kochi", label: "Kochi" },
    { value: "goa", label: "Goa" },
    { value: "mumbai", label: "Mumbai" },
  ];

  useEffect(() => {
    // debugger
    getMyFavouriteItemsList();
    // debugger
  }, [page, limit, searchQuery, filter]);

  const getMyFavouriteItemsList = async () => {
    try {
      let payload: any = {};
      if (searchQuery.length > 2) {
        payload.search = searchQuery;
      }
      const apiRes = await api.get("/item/getfavouritesItems", {
        params: {
          filters: JSON.stringify({
            ...payload,
                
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

  const handleViewDetails = (equipmentId: string) => {
    const equipment = itemList.find((item: any) => item.itemID === equipmentId);
    if (equipment) {
      setSelectedEquipment(equipment);
      showViewDetailModalOpen();
    }
  };

  const handleCloseDetailModal = () => {
    showViewDetailModalClose();
    setSelectedEquipment(null);
  };

  const onPageChange = (page: number) => {
    setPage(page);
  };

  const onLimitChange = (newLimit: any) => {
    setLimit(newLimit);
    setPage(1); // Reset to first page when limit changes
  };

  // const getFilteredData = () => {
  //   let filteredData = mockEquipmentData.filter((item: any) => {
  //     const matchesSearch =
  //       item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
  //       item.location.toLowerCase().includes(searchQuery.toLowerCase());

  //     // switch (activeTab) {
  //     //   case "available":
  //     //     return (
  //     //       (item.status === "Available" || item.status === "Reserved") &&
  //     //       matchesSearch
  //     //     );
  //     //   case "unavailable":
  //     //     return (
  //     //       (item.status === "Claimed" ||
  //     //         item.status === "Expired" ||
  //     //         item.status === "Withdrawn") &&
  //     //       matchesSearch
  //     //     );
  //     //   case "draft":
  //     //     return item.status === "Draft" && matchesSearch;
  //     //   default:
  //     //     return matchesSearch;
  //     // }
  //     return matchesSearch;
  //   });

  //   return filteredData;
  // };

  // const filteredEquipment = getFilteredData();

  return (
    <div className="py-6 bg-pageBackground/0">
      <div className="mx-auto">
        {/* Search Bar */}
        <div className="mb-6 px-2 md:px-0">
          <div className="flex gap-2 lg:gap-8 flex-col sm:flex-row justify-between  mb-4 ">
            <div className="relative max-w-md rounded-lg mt-1  bg-white ">
              <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="relative z-10 pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:none w-full md:w-96 focus:noneoutline-none focus:outline-none focus:ring-0 focus:border-primary"
              />
            </div>
            <div className="flex  justify-end">
              <CustomButton onClick={() => router.push("/browse-item")}>
                Browse Listing
              </CustomButton>
            </div>
          </div>
        </div>

        {/* Equipment Cards Grid */}
        {itemList.length > 0 && (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-6 mx-4 md:mx-0">
              {itemList.map((equipment: any) => (
                <FavouriteEquipmentCard
                  key={equipment.id}
                  equipment={equipment}
                  onViewDetails={handleViewDetails}
                  type="browse"
                  getMyFavouriteItemsList={getMyFavouriteItemsList}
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
          <div className="modal-box w-full max-w-7xl ">
            <FavouriteContributionDetailModal
              onClose={handleCloseDetailModal}
              equipment={selectedEquipment}
              // type="browse"
              getMyFavouriteItemsList={getMyFavouriteItemsList}
            />
          </div>
        </div>
      )}
    </div>
  );
}

export default MyFavouritesList;
