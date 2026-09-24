"use client";

import React, { useEffect, useState } from "react";
import CustomText from "@/commonUI/Text";
import {
  formatDate,
  getStatusBadgeColor,
  handleServerError,
  isPastDate,
} from "@/utils/helpers";
import {
  DEAL_STATUS,
  ITEM_STATUS,
  NODE_API_URL,
  publicPathName,
} from "@/utils/constants";
import { FaHeart, FaRegHeart } from "react-icons/fa6";
import api from "@/utils/api";

const FavouriteEquipmentCard = ({
  equipment,
  onViewDetails,
  type,
  getMyFavouriteItemsList,
}: any) => {
  const [favorite, setFavorite] = useState(equipment);
  const [climedStatusUser, setClimedStatusUser] = useState<any>(null);

  console.log(equipment)
  const getRequestsText = (status: string, requests: number) => {
    switch (status) {
      case "Available":
      case "Reserved":
        return `${requests} Requests`;
      case "Claimed":
      case "Expired":
      case "Withdrawn":
        return equipment.federationName;
      case "Draft":
        return `Condition : ${equipment.condition || "Good"}`;
      default:
        return `${requests || 0} Requests`;
    }
  };

  const getRequestsTextColor = (status: string) => {
    switch (status) {
      case "Available":
      case "Reserved":
        return "text-blue-600";
      case "Claimed":
      case "Expired":
      case "Withdrawn":
        return "text-red-600";
      case "Draft":
        return "text-blue-600";
      default:
        return "text-blue-600";
    }
  };

  // console.log(equipment, "equipmentequipment");

  useEffect(() => {
    if (equipment?.Item?.Requests.length > 0) {
      let findUser: any = equipment?.Item?.Requests.find(
        (item: any) => item.status === DEAL_STATUS.Claimed
      );
      setClimedStatusUser(findUser);
    }
  }, [equipment]);

  const findThumnailImage = () => {
    if (equipment?.Item?.ItemImages.length > 0) {
      const thumbnailImage = equipment?.Item?.ItemImages.find(
        (image: any) => image.isThumbnail
      );
      return `${NODE_API_URL}/static/itemImage/${thumbnailImage?.itemImage}`;
    }
  };

  const setFavourite = async () => {
    try {
      const apiRes = await api.put("/item/isFavorite", {
        itemID: equipment.itemID,
        isFavorite: favorite ? false : true,
      });

      const result = apiRes?.data?.data;
      if (result) {
        setFavorite(!favorite);
        getMyFavouriteItemsList();
      }
    } catch (error) {
      handleServerError(error);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow duration-200 p-3">
      {/* Status Badge */}
      <div className="relative">
        {/* Equipment Image */}
        <div className="aspect-video bg-gray-100 relative overflow-hidden rounded-2xl">
          <div className="absolute  -top-px left-0 z-10">
            <span
              className={`rounded-br-2xl rounded-tl-2xl px-2 py-1 text-xs font-medium text-white ${getStatusBadgeColor(
                equipment?.Item?.itemStatus
              )}`}
            >
              {equipment?.Item?.itemStatus}
            </span>
          </div>

          {type === "browse" && (
            <div className="absolute top-2 right-2 z-10">
              <div
                className={`bg-white rounded-full  p-1.5`}
                onClick={() => setFavourite()}
              >
                {favorite ? (
                  <FaHeart size={20} className="text-red-600 cursor-pointer" />
                ) : (
                  <FaRegHeart
                    size={20}
                    className="text-red-600 cursor-pointer"
                  />
                )}
                {/* <FaHeart size={20} className="text-red-600" />  */}
              </div>
            </div>
          )}

          <img
            src={findThumnailImage()}
            alt={equipment?.Item?.itemName}
            className="w-full h-full object-cover"
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              target.src = `${publicPathName}/no_image.png`; // Fallback image
            }}
          />
        </div>
      </div>

      {/* Card Content */}
      <div className="py-2">
        {/* Equipment Name */}
        <CustomText
          className="text-base font-semibold text-gray-900 mb-2 line-clamp-1"
          title={equipment?.Item?.itemName}
        >
          {equipment?.Item?.itemName}
        </CustomText>

        {/* Availability and Location */}
        <div className="space-y-1 mb-3">
          <CustomText className="text-sm text-gray-600">
            {isPastDate(equipment?.Item?.availabilityDate)
              ? `Availability Starting from ${formatDate(
                  equipment?.Item?.availabilityDate,
                  "d-m-y"
                )}`
              : `Expires on ${formatDate(equipment?.Item?.expiryDate, "d-m-y")}`}
          </CustomText>
          <CustomText className="text-sm text-primary font-medium italic">
            {/* {equipment?.Item?.City?.cityName},{" "}
            {equipment?.Item?.City?.state?.stateName},{" "} */}
            {equipment?.Item?.itemCountry?.countryName}
          </CustomText>
        </div>

        {/* Bottom Section */}
        <div className="flex items-center justify-between mt-4">
          {/* Requests/Federation/Condition */}

          {equipment?.Item?.itemStatus === ITEM_STATUS.Claimed && (
            <div
              className={`text-xs font-medium badge bg-primary/10 p-3 text-primary`}
            >
              {climedStatusUser?.Recipient?.name}
            </div>
          )}

          {(equipment?.Item?.itemStatus === ITEM_STATUS.Draft ||
            type === "browse") && (
            <div
              className={`text-xs font-medium badge bg-primary/10 p-3 text-primary`}
            >
              {/* Condition:{" "} */}
              {equipment?.Item?.condition}
            </div>
          )}

          {equipment?.Item?.itemStatus !== ITEM_STATUS.Claimed &&
            equipment?.Item?.itemStatus !== ITEM_STATUS.Draft &&
            type !== "browse" && (
              <div
                className={`text-xs font-medium badge bg-primary/10 p-3 ${getRequestsTextColor(
                  equipment?.Item?.status
                )}`}
              >
                {getRequestsText(
                  equipment?.Item?.status,
                  equipment?.Item?.requests
                )}
              </div>
            )}

          {/* View Details Button */}
          <button
            onClick={() => onViewDetails(equipment.itemID)}
            className="text-secondary text-sm font-medium transition-colors duration-200 link"
          >
            View Details
          </button>
        </div>
      </div>
    </div>
  );
};

export default FavouriteEquipmentCard;
