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

const EquipmentCard = ({
  equipment,
  onViewDetails,
  type,
  getMyContributionList,
}: any) => {
  const [favorite, setFavorite] = useState(equipment.Favorite);
  const [climedStatusUser, setClimedStatusUser] = useState<any>(null);

  const getRequestsText = (status: string, requests: number) => {
    switch (status) {
      case "Available":
        return `${requests} Requests`;
      case "Reserved":
        return `${requests} Requests`;
      case "Claimed":
        return climedStatusUser?.Recipient?.name;
      case "Expired":
        return `${requests} Requests`;
      case "Withdrawn":
        return `${requests} Requests`;
      case "Draft":
        return `${equipment.condition}`;
      default:
        return `${requests || 0} Requests`;
    }
  };

  const getRequestsTextColor = (status: string) => {
    switch (status) {
      case "Available":
      case "Reserved":
        return "text-primary";
      case "Claimed":
      case "Expired":
      case "Withdrawn":
        return "text-red-600";
      case "Draft":
        return "text-blue-600";
      default:
        return "text-primary";
    }
  };

  // console.log(equipment, "equipmentequipment");

  useEffect(() => {
    if (equipment.Requests.length > 0) {
      let findUser: any = equipment?.Requests.find(
        (item: any) => item.status === DEAL_STATUS.Claimed
      );
      setClimedStatusUser(findUser);
    }
  }, [equipment]);

  const findThumnailImage = () => {
    if (equipment?.ItemImages.length > 0) {
      const thumbnailImage = equipment?.ItemImages.find(
        (image: any) => image.isThumbnail
      );
      return `${NODE_API_URL}/static/itemImage/${thumbnailImage?.itemImage}`;
    }
  };

  const setFavourite = async (id: string) => {
    try {
      const apiRes = await api.put("/item/isFavorite", {
        itemID: equipment.id,
        isFavorite: favorite ? false : true,
      });

      const result = apiRes?.data?.data;
      if (result) {
        setFavorite(!favorite);
        getMyContributionList();
      }
    } catch (error) {
      handleServerError(error);
    }
  };


  return (
    <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden hover:shadow-md transition-shadow duration-200 p-3">
      {/* Status Badge */}
      <div className="relative">
        {/* Equipment Image */}
        <div className="aspect-video bg-gray-100 relative overflow-hidden rounded-2xl">
          <div className="absolute -top-px left-0 z-1">
            <span
              className={`rounded-br-2xl rounded-tl-2xl px-2 py-1 text-xs font-medium text-white - ${getStatusBadgeColor(
                equipment.itemStatus
              )}`}
            >
              {equipment.itemStatus}
            </span>
          </div>

          {type === "browse" && (
            <div className="absolute top-2 right-2 z-1">
              <div
                className={`bg-white rounded-full p-1.5`}
                onClick={() => setFavourite(equipment.id)}
              >
                {favorite ? (
                  <FaHeart size={18} className="text-red-600 cursor-pointer" />
                ) : (
                  <FaRegHeart
                    size={18}
                    className="text-red-600 cursor-pointer"
                  />
                )}
                {/* <FaHeart size={20} className="text-red-600" />  */}
              </div>
            </div>
          )}

          <img
            src={findThumnailImage()}
            alt={equipment.itemName}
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
          className="text-base font-semibold text-gray-900 mb-2 break-all line-clamp-1 tooltip"
          title={equipment.itemName}
        >
          {equipment.itemName}
        </CustomText>

        {/* Availability and Location */}
        <div className="space-y-1 mb-3">
          <CustomText className="text-sm text-gray-600">
            <CustomText className="text-sm text-gray-600">
              {isPastDate(equipment?.availabilityDate)
                ? `Availability Starting from ${formatDate(
                    equipment?.availabilityDate,
                    "d-m-y"
                  )}`
                : `Expires on ${formatDate(equipment?.expiryDate, "d-m-y")}`}
            </CustomText>
          </CustomText>
          <CustomText className="text-sm text-primary font-medium italic">
            {/* {equipment?.City?.cityName}, {equipment?.City?.state?.stateName},{" "} */}
            {equipment?.itemCountry?.countryName}
          </CustomText>
        </div>

        {/* Bottom Section */}
        <div className="flex items-center justify-between mt-4">
          {/* Requests/Federation/Condition */}

          {equipment.itemStatus === ITEM_STATUS.Claimed && (
            <div
              className={`text-xs font-medium badge bg-primary/10 p-3 text-primary`}
            >
              {/* WaveRider Federation */}
              {climedStatusUser?.Recipient?.name}
            </div>
          )}

          {(equipment.itemStatus === ITEM_STATUS.Draft ||
            type === "browse") && (
            <div
              className={`text-xs font-medium badge bg-primary/10 p-3 text-primary`}
            >
              {/* Condition:{" "} */}
              {equipment?.condition.charAt(0).toUpperCase() +
                equipment?.condition.slice(1)}
            </div>
          )}

          {equipment.itemStatus !== ITEM_STATUS.Claimed &&
            equipment.itemStatus !== ITEM_STATUS.Draft &&
            type !== "browse" && (
              <div
                className={`text-xs font-medium badge rounded-2xl bg-primary/10 p-3 ${getRequestsTextColor(
                  equipment.status
                )}`}
              >
                {getRequestsText(
                  equipment.itemStatus,
                  equipment?.Requests?.length
                )}
              </div>
            )}

          {/* View Details Button */}
          <button
            onClick={() => onViewDetails(equipment.id)}
            className="text-secondary text-sm font-medium transition-colors duration-200 link"
          >
            View Details
          </button>
        </div>
      </div>
    </div>
  );
};

export default EquipmentCard;
