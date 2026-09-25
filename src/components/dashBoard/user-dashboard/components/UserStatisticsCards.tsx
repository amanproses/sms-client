"use client";

import React, { useEffect, useState } from "react";
import CustomText from "@/commonUI/Text";
import { FiUsers, FiPackage, FiDollarSign, FiClock } from "react-icons/fi";
import { HiOutlineTrendingUp, HiOutlineTrendingDown } from "react-icons/hi";
import { TbSailboat } from "react-icons/tb";
import { PiChatTeardropText } from "react-icons/pi";
import CustomButton from "@/commonUI/Button";
import { publicPathName } from "@/utils/constants";
import { handleServerError } from "@/utils/helpers";
import api from "@/utils/api";
import { useRouter } from "next/navigation";
import BrowseItem from "./BrowseItem";

const UserStatisticsCard: any = ({ item }: any) => {
  const router = useRouter();
  return (
    <div
      onClick={() => router.push(item.onclick)}
      className={`${item.bgColor} rounded-2xl p-4 bg-white border border-gray-200 relative overflow-hidden cursor-pointer md:min-h-[290px]`}
    >
      <div>
        <span
          className={`absolute p-2 ps-5 rounded-bl-4xl top-0 right-0 !bg-[${item.bgColor}]`}
          style={{ backgroundColor: item.bgColor }}
        >
          <img
            src={`${publicPathName}/${item.img}`}
            alt="logo"
            className="pb-2"
            width={40}
            height={40}
          />
        </span>
        <div>
          <CustomText className="text-lg font-semibold text-secondary mb-2 pr-14">
            {item.title}
          </CustomText>
        </div>
        <div className="sm:my-5">
          <CustomText className="text-2xl font-semibold mt-3 mb-1">
            {item.value}
          </CustomText>
          <CustomText className="text-sm text-gray-500">
            {item.valueDasc}
          </CustomText>
        </div>
        <div className="sm:mb-5">
          <CustomText className="text-2xl font-semibold mt-3 mb-1">
            $ {item.amount}
          </CustomText>
          <CustomText className="text-sm text-gray-500">
            {item.amountDesc}
          </CustomText>
        </div>
        <div className="mt-3">
          <CustomButton
            // onClick={(e: any) => {
            //   e.stopPropagation();
            //   item?.openModel
            //     ? router.push(`${item.onclick}?openCreate=true`)
            //     : router.push(item.onclick);
            // }}
            onClick={(e: any) => {
              e.stopPropagation();
              if(item.BrowseItem){
                router.push("/browse-item")
              } else {
                item?.openModel ? router.push(`${item.onclick}?openCreate=true`) : router.push(item.onclick);
              }
            }
            }
            className="w-full"
          >
            {item.btnTitle}
          </CustomButton>
        </div>
      </div>
    </div>
  );
};

const UserStatisticsCards: any = () => {
  const [totalCount, setTotalCount] = useState<any>(0);

  useEffect(() => {
    // debugger
    getTotalNumber();
    // debugger
  }, []);

  const getTotalNumber = async () => {
    try {
      const apiRes = await api.get(
        "/dashboard/getAllContributionsRequestsCount"
      );

      const result = apiRes?.data?.data;

      if (result) {
        setTotalCount(result);
      }
    } catch (error) {
      handleServerError(error);
    }
  };

  const cards = [
    {
      title: "My Contributions",
      value: totalCount?.contributionsCount,
      valueDasc: "Total Number",
      amount: totalCount?.sumofContributionsItemValue,
      amountDesc: "Total Value",
      btnTitle: "Contribute Now",
      img: `dash2.png`,
      bgColor: "#E4F3FF",
      onclick: "/my-contribution",
      openModel: "openContributionModal",
    },
    {
      title: "My Requests",
      value: totalCount?.requestsCount,
      valueDasc: "Number Claimed",
      amount: totalCount?.totleValueOfRequestedItems,
      amountDesc: "Total Claimed Value",
      btnTitle: "Make Request",
      img: `emaildash.png`,
      bgColor: "#FFECED",
      onclick: "/requests/request-sent",
      BrowseItem: "openRequestModal",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-1 xl:grid-cols-1 gap-6">
      {cards.map((card, index) => (
        <UserStatisticsCard item={card} key={index} />
      ))}
    </div>
  );
};

export default UserStatisticsCards;
