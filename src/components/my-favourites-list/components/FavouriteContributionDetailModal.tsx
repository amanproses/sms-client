"use client";

import React, { useEffect, useState } from "react";
import { FiX } from "react-icons/fi";
import CustomButton from "@/commonUI/Button";
import CustomText from "@/commonUI/Text";
import { ITEM_STATUS, NODE_API_URL, publicPathName } from "@/utils/constants";
import {
  formatDate,
  getCurrencySymbol,
  getStatusColor,
  handleServerError,
  isPastDate,
  toastAlert,
} from "@/utils/helpers";
import api from "@/utils/api";
import CustomTextarea from "@/commonUI/TextArea";
import { getLsUser } from "@/services/localStorageService";
import ProductImageGallery from "@/components/image-gallery/ImageGallery";

const FavouriteContributionDetailModal = ({
  onClose,
  equipment,
  getMyFavouriteItemsList,
}: any) => {
  const [iamgeArray, setIamgeArray] = useState<any>([]);
  const [requestMessage, setRequestMessage] = useState("");
  const [requestLoading, setRequestLoading] = useState(false);

  const userData = getLsUser()?.user;

  useEffect(() => {
    if (equipment?.Item?.ItemImages?.length > 0) {
      // let imageArr: any = [];

      // for (let im of equipment?.Item?.ItemImages) {
      //   if (!im.isThumbnail) {
      //     imageArr.push(im);
      //   }
      // }

      const IMAGE_URL = `${NODE_API_URL}/static/itemImage`;

      // Separate thumbnail image and others
      const thumbnailImg = equipment?.Item?.ItemImages.find(
        (img: any) => img.isThumbnail,
      );
      const otherImgs = equipment?.Item?.ItemImages.filter(
        (img: any) => !img.isThumbnail,
      );

      // Merge thumbnail first + rest of the images
      const orderedImgs = thumbnailImg
        ? [thumbnailImg, ...otherImgs]
        : otherImgs;

      // Map to the desired structure
      const tempImg = orderedImgs.map((img: any) => ({
        thumbnail: `${IMAGE_URL}/${img.itemImage}`,
        original: `${IMAGE_URL}/${img.itemImage}`,
      }));

      setIamgeArray([...tempImg]);

      // setIamgeArray(imageArr);
    }

    if (equipment?.Item?.Requests?.length > 0) {
      setRequestMessage(equipment?.Item?.Requests[0]?.message);
    }
  }, [equipment]);

  const findThumnailImage = () => {
    if (equipment?.Item?.ItemImages?.length > 0) {
      const thumbnailImage = equipment?.Item?.ItemImages.find(
        (image: any) => image.isThumbnail,
      );
      return thumbnailImage
        ? `${NODE_API_URL}/static/itemImage/${thumbnailImage?.itemImage}`
        : `${publicPathName}/no_image.png`;
    }
    return `${publicPathName}/no_image.png`;
  };

  // const formatDate = (dateString: string) => {
  //   return new Date(dateString).toLocaleDateString('en-US', {
  //     year: 'numeric',
  //     month: 'long',
  //     day: 'numeric'
  //   });
  // };

  const handleSendRequest = async () => {
    try {
      if (!equipment.itemID) {
        return toastAlert("error", "Something went wrong");
      }
      if (!requestMessage) {
        return toastAlert("error", "Please enter message");
      }

      setRequestLoading(true);
      if (equipment?.itemID) {
        let payload = {
          itemID: equipment.itemID,
          message: requestMessage,
          userID: userData.id,
        };

        const apiRes = await api.post(`/request/addRequest`, payload);
        const result = apiRes?.data?.data;

        if (result) {
          setRequestLoading(false);
          toastAlert("success", "Request sent successfully");
          onClose();
          getMyFavouriteItemsList();
        }
      }
    } catch (error) {
      setRequestLoading(false);
      handleServerError(error);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-xl w-full">
      {/* Header */}
      <div className="modalHeader">
        <h2 className="text-xl font-semibold text-primary">Item Details</h2>
        <button onClick={onClose} className="closeBtn">
          <FiX className="w-6 h-6" />
        </button>
      </div>

      {/* Content */}
      <div className="modalBody mt-0">
        <div className="">
          {/* Left Column - Images */}
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-2">
              <h3 className="text-xl font-semibold text-gray-900 break-all">
                {equipment?.Item?.itemName || ""}
              </h3>
              <div
                className={`badge rounded-2xl ${getStatusColor(
                  equipment?.Item?.itemStatus,
                )}`}
              >
                {equipment?.Item?.itemStatus}
              </div>
              {equipment?.Item?.itemStatus === ITEM_STATUS.Claimed && (
                <div className="italic">
                  <CustomText className="text-primary">
                    by {equipment?.Item?.RecipientItem[0]?.Recipient?.name}
                  </CustomText>
                </div>
              )}
              {equipment?.Item?.itemStatus === ITEM_STATUS.Reserved && (
                <div className="italic">
                  <CustomText className="text-sm text-secondary">
                    for {equipment?.Item?.RecipientItem[0]?.Recipient?.name}
                  </CustomText>
                </div>
              )}
            </div>

            <div className="text-sm mt-1 flex justify-between items-center">
              <CustomText className="text-primary italic">
                {isPastDate(equipment?.Item?.availabilityDate)
                  ? `Availability Starting from ${formatDate(
                      equipment?.Item?.availabilityDate,
                      "d-m-y",
                    )}`
                  : `Expires on ${formatDate(
                      equipment?.Item?.expiryDate,
                      "d-m-y",
                    )}`}
              </CustomText>
            </div>
          </div>

          {/* User Profile */}
          {/* {equipment?.Item?.isProfileVisibility && (
            <div className="flex items-center gap-3 mt-2 text-primary">
              <CustomText>Name: </CustomText>
              <CustomText className="font-semibold">
                {equipment?.Item?.User?.name}
              </CustomText>
            </div>
          )} */}

          <div className="grid grid-cols-1 lg:grid-cols-3 xl:grid-cols-2 gap-4 mt-4">
            <div className="col-span-1">
              <div className="">
                {iamgeArray?.length > 0 ? (
                  <div className="cursor-pointer">
                    <ProductImageGallery productImages={iamgeArray} />
                  </div>
                ) : (
                  <div className="">
                    <img
                      src={`${publicPathName}/no_image.png`}
                      alt={equipment?.Item?.itemName || "Equipment"}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
              </div>
            </div>

            {/* Right Column - Details */}
            <div className="border-0 border-accent rounded-2xl sm:px-4 lg:col-span-2 xl:col-span-1">
              {/* Equipment Details Grid */}
              <div className="grid grid-cols-3 gap-4 text-sm mt-4">
                <div>
                  <CustomText className="detailLabel">Activity Type</CustomText>
                  <CustomText className="detailValue">
                    {equipment?.Item?.ActivityType?.activityTypeName || "N/A"}
                  </CustomText>
                </div>
                <div className="">
                  <CustomText className="detailLabel">Item Category</CustomText>
                  <CustomText className="detailValue">
                    {equipment?.Item?.ItemCategory?.itemCategoryName || "N/A"}
                  </CustomText>
                </div>

                <div>
                  <CustomText className="detailLabel">
                    UID/Serial No.
                  </CustomText>
                  <CustomText className="detailValue">
                    {equipment?.Item?.UID || "N/A"}
                  </CustomText>
                </div>
                <div>
                  <CustomText className="detailLabel">Brand Name</CustomText>
                  <CustomText className="detailValue">
                    {equipment?.Item?.brandName || "N/A"}
                  </CustomText>
                </div>
                <div>
                  <CustomText className="detailLabel">Model Name</CustomText>
                  <CustomText className="detailValue">
                    {equipment?.Item?.modelName || "N/A"}
                  </CustomText>
                </div>
                <div>
                  <CustomText className="detailLabel">
                    Dimension/Size
                  </CustomText>
                  <CustomText className="detailValue">
                    {equipment?.Item?.dimension}{" "}
                    {equipment?.Item?.dimensionType}
                  </CustomText>
                </div>
                <div>
                  <CustomText className="detailLabel">Weight</CustomText>
                  <CustomText className="detailValue">
                    {equipment?.Item?.weight} {equipment?.Item?.weightType}
                  </CustomText>
                </div>
                <div>
                  <CustomText className="detailLabel">Colour</CustomText>
                  <CustomText className="detailValue">
                    {equipment?.Item?.color || "N/A"}
                  </CustomText>
                </div>
                <div>
                  <CustomText className="detailLabel">Condition</CustomText>
                  <CustomText className="detailValue">
                    {equipment?.Item?.condition || "N/A"}
                  </CustomText>
                </div>
                <div>
                  <CustomText className="detailLabel">Usage</CustomText>
                  <CustomText className="detailValue">
                    {equipment?.Item?.usage || "N/A"}
                  </CustomText>
                </div>
                <div>
                  <CustomText className="detailLabel">Age of Item</CustomText>
                  <CustomText className="detailValue">
                    {equipment?.Item?.ageOfItem} years
                  </CustomText>
                </div>
                <div>
                  <CustomText className="detailLabel">
                    Estimated Value
                  </CustomText>
                  <CustomText className="detailValue">
                    {getCurrencySymbol(equipment?.Item?.currencyType)}{" "}
                    {equipment?.Item?.estimatedValue}
                  </CustomText>
                </div>
              </div>

              {/* Additional Information */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mt-4">
                <div>
                  <CustomText className="detailLabel">
                    Item Handover Preference
                  </CustomText>
                  <CustomText className="detailValue">
                    {equipment?.Item?.itemHandoverPreference || "N/A"}
                  </CustomText>
                </div>
                <div className="lg:col-span-1">
                  <CustomText className="detailLabel">Item Location</CustomText>
                  <CustomText className="detailValue">
                    {/* {equipment?.Item?.City?.cityName},{" "}
                    {equipment?.Item?.City?.state?.stateName},{" "} */}
                    {equipment?.Item?.itemCountry?.countryName || "--"}
                    {/* (
                    &nbsp;
                    {equipment?.Item?.pincode} ) */}
                  </CustomText>
                </div>

                <div className="">
                  {/* <CustomText className="detailLabel">
                    Google map URL
                  </CustomText> */}
                  {equipment?.Item?.googleMapURL && (
                    <CustomButton className="detailValue btn-sm">
                      <a
                        href={equipment?.Item?.googleMapURL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-white break-all"
                      >
                        View Location
                      </a>
                    </CustomButton>
                  )}
                </div>
                <div className="lg:col-span-3">
                  <CustomText className="detailLabel">
                    Describe Condition
                  </CustomText>
                  <CustomText className="detailValue">
                    {equipment?.Item?.describeCondition || "N/A"}
                  </CustomText>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="py-4 sm:border-t sm:border-accent sm:mt-5">
          <CustomText className="detailLabel">
            Additional Description
          </CustomText>
          <CustomText className="detailValue">
            <span
              dangerouslySetInnerHTML={{
                __html: equipment?.Item?.description || "N/A",
              }}
            ></span>
          </CustomText>
        </div>

        {/* User Profile */}
        {equipment?.Item?.isProfileVisibility && (
          <div className="flex items-center gap-3 my-5">
            <div className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center">
              <span className="text-gray-600 font-medium">
                {equipment?.Item?.User?.name?.charAt(0).toUpperCase() || "U"}
              </span>
            </div>
            <div>
              <p className="font-medium text-gray-900">
                {equipment?.Item?.User?.name}
              </p>
            </div>
          </div>
        )}

        {/* Requests Section */}
        {userData?.id !== equipment?.Item?.userID && (
          <div className="pt-4">
            <div>
              <CustomTextarea
                label="Describe Your Request"
                placeholder="Write a message"
                value={requestMessage}
                onChange={(e) => setRequestMessage(e.target.value)}
                rows={5}
                required
                disabled={
                  equipment?.Item?.Requests?.[0]?.message ? true : false
                }
                className="w-full  disabled:max-h-[300px] disabled:resize-none"
              />
            </div>
          </div>
        )}
      </div>

      {/* Action Buttons */}
      {userData?.id !== equipment?.Item?.userID && (
        <div className="flex justify-end gap-3 p-4 sticky bottom-0 bg-white">
          {/* <CustomButton className="!border !border-red-600 !text-red-600 bg-white hover:bg-red-50">
            Withdraw
          </CustomButton> */}
          <CustomButton
            loading={requestLoading}
            className=" bg-primary text-white"
            onClick={() => handleSendRequest()}
            disabled={equipment?.Item?.Requests?.[0]?.message ? true : false}
          >
            Send Request
          </CustomButton>
        </div>
      )}
    </div>
  );
};

export default FavouriteContributionDetailModal;
