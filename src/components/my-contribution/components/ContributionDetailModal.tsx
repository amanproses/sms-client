"use client";

import React, { useEffect, useState } from "react";
import { FiX } from "react-icons/fi";
import CustomButton from "@/commonUI/Button";
import CustomText from "@/commonUI/Text";
import {
  DEAL_STATUS,
  ITEM_STATUS,
  NODE_API_URL,
  publicPathName,
} from "@/utils/constants";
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
import { set } from "date-fns";
import ProductImageGallery from "@/components/image-gallery/ImageGallery";
import { useRouter } from "next/navigation";

const ContributionDetailModal = ({
  onClose,
  equipment,
  type,
  cretaeOpenModal,
  setSelectedEquipment,
  getMyContributionList,
  getMyBrouseItemsList,
}: any) => {
  const router = useRouter();

  const [iamgeArray, setIamgeArray] = useState<any>([]);
  const [requestMessage, setRequestMessage] = useState("");
  const [requestLoading, setRequestLoading] = useState(false);
  const [climedStatusUser, setClimedStatusUser] = useState<any>(null);
  const [dealAcceptedStatusUser, setDealAcceptedStatusUser] =
    useState<any>(null);
  const userData = getLsUser()?.user;

  useEffect(() => {
    if (equipment?.ItemImages?.length > 0) {
      // let imageArr: any = [];

      // for (let im of equipment.ItemImages) {
      //   if (!im.isThumbnail) {
      //     imageArr.push(im);
      //   }
      // }

      const IMAGE_URL = `${NODE_API_URL}/static/itemImage`;

      // Separate thumbnail image and others
      const thumbnailImg = equipment?.ItemImages?.find(
        (img: any) => img.isThumbnail,
      );
      const otherImgs = equipment?.ItemImages?.filter(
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

    if (equipment?.Requests?.length > 0) {
      setRequestMessage(equipment?.Requests[0]?.message);
    }

    if (equipment.Requests.length > 0) {
      let findUser: any = equipment?.Requests.find(
        (item: any) => item.status === DEAL_STATUS.Claimed,
      );
      setClimedStatusUser(findUser);
    }

    if (equipment.Requests.length > 0) {
      let findUser: any = equipment?.Requests.find(
        (item: any) => item.status === DEAL_STATUS.Deal_Accepted,
      );
      setDealAcceptedStatusUser(findUser);
    }
  }, [equipment]);

  useEffect(() => {}, [equipment]);

  const findThumnailImage = () => {
    if (equipment?.ItemImages?.length > 0) {
      const thumbnailImage = equipment?.ItemImages?.find(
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

  const handleItemStatusChange = async (status: any) => {
    try {
      if (equipment?.id) {
        const apiRes = await api.put(`/item/updateItemStatus/${equipment.id}`, {
          itemStatus: status,
        });
        const result = apiRes?.data?.data;
        if (result) {
          toastAlert("success", "Item status upated successfully.");
          onClose();
          getMyContributionList();
        }
      }
    } catch (error) {
      handleServerError(error);
    }
  };

  const handleEditItem = () => {
    cretaeOpenModal();
    onClose();
    setSelectedEquipment(equipment);
  };

  const handleDeleteItem = async () => {
    try {
      if (equipment?.id) {
        const apiRes = await api.delete(`/item/deleteItem/${equipment.id}`);
        const result = apiRes?.data?.data;
        if (result) {
          toastAlert("success", apiRes?.data?.msg);
          onClose();
          getMyContributionList();
        }
      }
    } catch (error) {
      handleServerError(error);
    }
  };

  const handleSendRequest = async () => {
    try {
      if (!equipment.id) {
        return toastAlert("error", "Something went wrong");
      }
      if (!requestMessage) {
        return toastAlert("error", "Please enter message");
      }

      setRequestLoading(true);
      if (equipment?.id) {
        let payload = {
          itemID: equipment.id,
          message: requestMessage,
          userID: userData.id,
        };

        const apiRes = await api.post(`/request/addRequest`, payload);
        const result = apiRes?.data?.data;

        if (result) {
          setRequestLoading(false);
          toastAlert("success", "Request sent successfully.");
          onClose();
          getMyBrouseItemsList();
        }
      }
    } catch (error) {
      setRequestLoading(false);
      handleServerError(error);
    }
  };

  const handleManageRequest = () => {
    if (type === "admin") {
      router.push(`/request-management`);
    } else {
      router.push(`/requests/request-received`);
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
        {/* <div className="grid grid-cols-1 lg:grid-cols-2 gap-8"> */}
        <div className="">
          <div className="sm:flex sm:flex-wrap justify-between items-center">
            <div className="sm:flex sm:flex-wrap items-center gap-4">
              <h3 className="text-xl font-semibold text-gray-900 break-all">
                {equipment?.itemName || ""}
              </h3>
              <div className="flex items-center gap-1">
                <div
                  className={`badge rounded-2xl ${getStatusColor(
                    equipment?.itemStatus,
                  )}`}
                >
                  {equipment?.itemStatus}
                </div>
                {equipment?.itemStatus === ITEM_STATUS.Claimed && (
                  <div className="italic">
                    <CustomText className="text-primary">
                      by {equipment?.RecipientItem[0]?.Recipient?.name}
                    </CustomText>
                  </div>
                )}
                {equipment?.itemStatus === ITEM_STATUS.Reserved && (
                  <div className="italic">
                    <CustomText className="text-sm text-secondary">
                      for {equipment?.RecipientItem[0]?.Recipient?.name}
                    </CustomText>
                  </div>
                )}
              </div>
            </div>

            <div className="text-sm mt-1 flex justify-between items-center">
              <CustomText className="text-primary italic">
                {isPastDate(equipment?.availabilityDate)
                  ? `Availability Starting from ${formatDate(
                      equipment?.availabilityDate,
                      "d-m-y",
                    )}`
                  : `Expires on ${formatDate(equipment?.expiryDate, "d-m-y")}`}
              </CustomText>
            </div>
          </div>
          {/* User Profile
          {((equipment?.isProfileVisibility && type === "browse") ||
            type === "MyItem" ||
            type === "admin") && (
              <div className="flex items-center gap-3 mt-2 text-primary">
                <CustomText>Name: </CustomText>
                <CustomText className="font-semibold">{equipment?.User?.name}</CustomText>
              </div>
            )} */}

          <div className="grid grid-cols-1 lg:grid-cols-3 xl:grid-cols-2 gap-4 mt-4">
            {/* Left Column - Images */}
            <div className="lg:col-span-1 xl:col-span-1">
              {/* Main Image */}
              <div className="">
                {iamgeArray?.length > 0 ? (
                  <div className="">
                    <ProductImageGallery productImages={iamgeArray} />
                  </div>
                ) : (
                  <div className="">
                    <img
                      src={`${publicPathName}/no_image.png`}
                      alt={equipment?.itemName || "Equipment"}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
              </div>
            </div>

            {/* Right Column - Details */}
            <div className="border-0 border-accent rounded-2xl sm:px-4 lg:col-span-2 xl:col-span-1">
              <div>
                {/* {equipment?.itemStatus === ITEM_STATUS.Reserved && (
                <div className="">
                  <CustomText className="text-lg font-medium text-primary">
                    Reserved for {dealAcceptedStatusUser?.Recipient?.name}
                  </CustomText>
                </div>
              )} */}

                {/* {equipment?.itemStatus === ITEM_STATUS.Claimed && (
                <div className="mb-4">
                  <CustomText className="text-lg font-medium text-primary">
                    Claimed by {climedStatusUser?.Recipient?.name}
                  </CustomText>
                </div>
              )} */}

                {/* Requests Section */}

                {/* {equipment?.itemStatus !== ITEM_STATUS.Claimed &&
                type !== "browse" && (
                  <div className="">
                    <div className="flex items-center gap-4 mb-4">
                      <h4 className="font-semibold">
                        Requests{" "}
                        <span className="bg-primary/20 text-primary detailLabel px-2 py-1 rounded-full ml-2">
                          {equipment?.Requests?.length}
                        </span>
                      </h4>
                    </div>
                  </div>
                )} */}
              </div>

              {/* Equipment Details Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 text-sm mt-4">
                <div>
                  <CustomText className="detailLabel">Activity Type</CustomText>
                  <CustomText className="detailValue">
                    {equipment?.ActivityType?.activityTypeName || "N/A"}
                  </CustomText>
                </div>
                <div className="">
                  <CustomText className="detailLabel">Item Category</CustomText>
                  <CustomText className="detailValue">
                    {equipment?.ItemCategory?.itemCategoryName || "N/A"}
                  </CustomText>
                </div>

                <div>
                  <CustomText className="detailLabel">
                    UID/Serial No.
                  </CustomText>
                  <CustomText className="detailValue">
                    {equipment?.UID || "N/A"}
                  </CustomText>
                </div>
                <div>
                  <CustomText className="detailLabel">Brand Name</CustomText>
                  <CustomText className="detailValue">
                    {equipment?.brandName || "N/A"}
                  </CustomText>
                </div>
                <div>
                  <CustomText className="detailLabel">Model Name</CustomText>
                  <CustomText className="detailValue">
                    {equipment?.modelName || "N/A"}
                  </CustomText>
                </div>
                <div>
                  <CustomText className="detailLabel">
                    Dimension/Size
                  </CustomText>
                  <CustomText className="detailValue">
                    {equipment?.dimension} {equipment?.dimensionType}
                  </CustomText>
                </div>
                <div>
                  <CustomText className="detailLabel">Weight</CustomText>
                  <CustomText className="detailValue">
                    {equipment?.weight} {equipment?.weightType}
                  </CustomText>
                </div>
                <div>
                  <CustomText className="detailLabel">Colour</CustomText>
                  <CustomText className="detailValue">
                    {equipment?.color || "N/A"}
                  </CustomText>
                </div>
                <div>
                  <CustomText className="detailLabel">Condition</CustomText>
                  <CustomText className="detailValue">
                    {equipment?.condition || "N/A"}
                  </CustomText>
                </div>
                <div>
                  <CustomText className="detailLabel">Usage</CustomText>
                  <CustomText className="detailValue">
                    {equipment?.usage || "N/A"}
                  </CustomText>
                </div>
                <div>
                  <CustomText className="detailLabel">Age of Item</CustomText>
                  <CustomText className="detailValue">
                    {equipment?.ageOfItem} years
                  </CustomText>
                </div>
                <div>
                  <CustomText className="detailLabel">
                    Estimated Value
                  </CustomText>
                  <CustomText className="detailValue">
                    {getCurrencySymbol(equipment?.currencyType)}{" "}
                    {equipment?.estimatedValue}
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
                    {equipment?.itemHandoverPreference || "N/A"}
                  </CustomText>
                </div>

                <div className="">
                  <CustomText className="detailLabel">Item Location</CustomText>
                  <CustomText className="detailValue">
                    {/* {equipment?.City?.cityName},{" "}
                  {equipment?.City?.state?.stateName},{" "} */}
                    {equipment?.itemCountry?.countryName || "--"}
                    {/* ( &nbsp; */}
                    {/* {equipment?.pincode} ) */}
                  </CustomText>
                </div>

                <div className="">
                  {/* <CustomText className="detailLabel">
                    Google map URL
                  </CustomText> */}
                  {equipment?.googleMapURL && (
                    <CustomButton className="detailValue btn-sm">
                      <a
                        href={equipment.googleMapURL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-white break-all"
                      >
                        View Location
                      </a>
                    </CustomButton>
                  )}
                </div>

                <div>
                  <CustomText className="detailLabel">
                    Describe Condition
                  </CustomText>
                  <CustomText className="detailValue">
                    {equipment?.describeCondition || "N/A"}
                  </CustomText>
                </div>

                {/* <div>
                  <CustomText className="detailLabel">
                    Additional Description
                  </CustomText>
                  <CustomText className="detailValue">
                    <span
                      dangerouslySetInnerHTML={{
                        __html: equipment?.description || "N/A",
                      }}
                    ></span>
                  </CustomText>
                </div> */}
              </div>
              {/* User Profile */}
              {/* {((equipment?.isProfileVisibility && type === "browse") ||
            type === "MyItem" ||
            type === "admin") && (
              <div className="flex items-center gap-3 mt-5">
                <div className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center">
                  <span className="text-gray-600 font-medium">
                    {equipment?.User?.name?.charAt(0).toUpperCase() || "U"}
                  </span>
                </div>
                <div>
                  <p className="font-medium text-gray-900">
                    {equipment?.User?.name}
                  </p>
                </div>
              </div>
            )} */}
            </div>
          </div>
        </div>
        <div className="pt-4 sm:border-t sm:border-accent sm:mt-5">
          <CustomText className="detailLabel">
            Additional Description
          </CustomText>
          <CustomText className="detailValue">
            <span
              dangerouslySetInnerHTML={{
                __html: equipment?.description || "N/A",
              }}
            ></span>
          </CustomText>
        </div>

        {/* User Profile */}
        {((equipment?.isProfileVisibility && type === "browse") ||
          type === "MyItem" ||
          type === "admin") && (
          <div className="flex items-center gap-3 mt-5">
            <div className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center">
              <span className="text-gray-600 font-medium">
                {equipment?.User?.name?.charAt(0).toUpperCase() || "U"}
              </span>
            </div>
            <div>
              <p className="font-medium text-gray-900">
                {equipment?.User?.name}
              </p>
            </div>
          </div>
        )}

        {/* Requests Section */}
        {userData?.id !== equipment?.userID && (
          <>
            {type === "browse" && (
              <div className="pt-4">
                <div>
                  <CustomTextarea
                    label="Describe Your Request"
                    placeholder="Write a message"
                    value={requestMessage}
                    onChange={(e) => setRequestMessage(e.target.value)}
                    rows={5}
                    required
                    disabled={equipment?.Requests?.[0]?.message ? true : false}
                    className="w-full disabled:max-h-[300px] disabled:resize-none"
                  />
                </div>
              </div>
            )}
          </>
        )}
      </div>

      <div className="modalFooter">
        {userData?.id !== equipment?.userID && (
          <>
            {type === "browse" && (
              <div className="">
                <CustomButton
                  loading={requestLoading}
                  className=" bg-primary text-white"
                  onClick={() => handleSendRequest()}
                  disabled={equipment?.Requests?.[0]?.message ? true : false}
                >
                  Send Request
                </CustomButton>
              </div>
            )}
          </>
        )}
        {equipment?.itemStatus !== ITEM_STATUS.Claimed && (
          <>
            {type === "MyItem" && (
              <div className="flex justify-end gap-3">
                {equipment?.itemStatus === ITEM_STATUS.Available && (
                  <CustomButton
                    className="border! border-red-600! text-red-600! bg-white hover:bg-red-50"
                    onClick={() =>
                      handleItemStatusChange(ITEM_STATUS.Withdrawn)
                    }
                  >
                    Withdraw
                  </CustomButton>
                )}

                {(equipment?.itemStatus === ITEM_STATUS.Withdrawn ||
                  equipment?.itemStatus === ITEM_STATUS.Expired ||
                  equipment?.itemStatus === ITEM_STATUS.Draft) && (
                  <CustomButton
                    className="border! border-red-600! text-red-600! bg-white hover:bg-red-50"
                    onClick={() => handleDeleteItem()}
                  >
                    Remove
                  </CustomButton>
                )}

                <CustomButton
                  className="border! border-primary! bg-white text-primary!"
                  onClick={() => handleEditItem()}
                >
                  Edit
                </CustomButton>

                <CustomButton
                  className="bg-primary text-white"
                  onClick={() => handleManageRequest()}
                >
                  View Requests
                  {equipment?.itemStatus !== ITEM_STATUS.Claimed &&
                    type !== "browse" && (
                      <div className="">
                        <div className="flex items-center gap-4">
                          <h4 className="font-semibold">
                            <span className="bg-white text-primary detailLabel px-2 py-1 rounded-full ml-2">
                              {equipment?.Requests?.length}
                            </span>
                          </h4>
                        </div>
                      </div>
                    )}
                </CustomButton>

                {(equipment?.itemStatus === ITEM_STATUS.Withdrawn ||
                  equipment?.itemStatus === ITEM_STATUS.Expired) && (
                  <CustomButton
                    className="bg-secondary text-white"
                    onClick={() =>
                      handleItemStatusChange(ITEM_STATUS.Available)
                    }
                  >
                    Re-Publish
                  </CustomButton>
                )}

                {equipment?.itemStatus === ITEM_STATUS.Draft && (
                  <CustomButton
                    className="bg-primary text-white"
                    onClick={() =>
                      handleItemStatusChange(ITEM_STATUS.Available)
                    }
                  >
                    Publish
                  </CustomButton>
                )}
              </div>
            )}
          </>
        )}

        {/* {equipment?.itemStatus !== ITEM_STATUS.Claimed && type !== "browse" && (
          <div>
            <CustomButton
              className="bg-primary text-white"
              onClick={() => handleManageRequest()}
            >
              View Requests
            </CustomButton>
          </div>
        )} */}
      </div>
    </div>
  );
};

export default ContributionDetailModal;
