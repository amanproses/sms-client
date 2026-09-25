"use client";

import React, { useEffect, useState } from "react";
import CustomText from "@/commonUI/Text";
import { FiUsers, FiPackage, FiDollarSign, FiClock } from "react-icons/fi";
import { HiOutlineTrendingUp, HiOutlineTrendingDown } from "react-icons/hi";
import { RxCross1 } from "react-icons/rx";
import api from "@/utils/api";
import { handleServerError } from "@/utils/helpers";

interface StatisticsCardsProps {
  data: {
    totalUsers: number;
    totalDonations: number;
    equipmentListed: number;
    pendingKyc: number;
    usersTrend?: { value: string; isPositive: boolean };
    donationsTrend?: { value: string; isPositive: boolean };
    equipmentTrend?: { value: string; isPositive: boolean };
    kycTrend?: { value: string; isPositive: boolean };
  };
}

const StatCard: any = ({
  title,
  value,
  description,
  icon,
  iconColor,
  bgColor = "bg-white",
}: any) => {
  return (
    <div
      className={`${bgColor} rounded-lg p-4 shadow-sm border border-gray-100 relative overflow-hidden`}
    >
      <div className="flex items-start justify-between">
        {/* Left side content */}
        <div className="flex-1">
          <CustomText className="text-sm font-medium text-gray-600 mb-2">
            {title}
          </CustomText>
          <div className="flex items-center gap-2">
            <CustomText className="text-2xl font-bold text-textPrimary mb-1">
              {typeof value === "number" ? value.toLocaleString() : value}
            </CustomText>
          </div>
          <CustomText className="text-xs text-gray-500 mt-1">
            {description}
          </CustomText>
        </div>

        {/* Right side mini chart */}
        <div
          className={`w-12 h-12 ml-4 flex justify-center items-center rounded-md ${iconColor}`}
        >
          {icon}
          {/* <svg
            width="64"
            height="48"
            viewBox="0 0 64 48"
            className="text-green-400"
          >
            <defs>
              <linearGradient
                id={`gradient-${title.replace(/\s+/g, "")}`}
                x1="0%"
                y1="0%"
                x2="0%"
                y2="100%"
              >
                <stop offset="0%" stopColor="currentColor" stopOpacity="0.3" />
                <stop
                  offset="100%"
                  stopColor="currentColor"
                  stopOpacity="0.05"
                />
              </linearGradient>
            </defs>
            <path
              d="M0,40 Q8,35 16,30 T32,25 T48,20 T64,15"
              stroke="currentColor"
              strokeWidth="2"
              fill="none"
            />
            <path
              d="M0,40 Q8,35 16,30 T32,25 T48,20 T64,15 L64,48 L0,48 Z"
              fill={`url(#gradient-${title.replace(/\s+/g, "")})`}
            />
          </svg> */}
        </div>
      </div>
    </div>
  );
};

const StatisticsCards = () => {
  const [cardData, setCardData] = useState<any>([]);

  useEffect(() => {
    getAminCardsData();
  }, []);

  const getAminCardsData = async () => {
    try {
      const apiRes = await api.get("/dashboard/getAllAdminDashboardCartData");
      const result = apiRes?.data?.data;
      setCardData(result);
      // console.log(result, "resultresultresult");
    } catch (error) {
      handleServerError(error);
    }
  };

  //   const cards = [
  //   {
  //     title: "Total Contributions",
  //     value: cardData?.totalContributions,
  //     icon: <FiDollarSign className="w-5 h-5" />,
  //     description: "Overall numbers till date",
  //     bgColor: "bg-white",
  //     iconColor: "bg-purple-700/10 text-purple-700",
  //   },
  //   {
  //     title: "Total Claimed Items",
  //     value: cardData?.totalClaimedItems,
  //     icon: <FiDollarSign className="w-5 h-5" />,
  //     description: "Overall numbers till date",
  //     bgColor: "bg-white",
  //     iconColor: "bg-green-700/10 text-green-700",
  //   },
  //   {
  //     title: "Total Users",
  //     value: cardData?.totalUsers,
  //     icon: <FiUsers className="w-5 h-5" />,
  //     description: "Overall numbers till date",
  //     bgColor: "bg-white",
  //     iconColor: "bg-orange-700/10 text-orange-700",
  //   },
  //   {
  //     title: "Pending KYC Approval",
  //     value: cardData?.pendingKYCApproval,
  //     icon: <FiClock className="w-5 h-5" />,
  //     description: "Overall numbers till date",
  //     bgColor: "bg-white",
  //     iconColor: "bg-indigo-700/10 text-indigo-700",
  //   },
  //   {
  //     title: "Total Claimed Value",
  //     value: cardData?.totalClaimedValue,
  //     icon: <FiDollarSign className="w-5 h-5" />,
  //     description: "Overall numbers till date",
  //     bgColor: "bg-white",
  //     iconColor: "bg-cyan-700/10 text-cyan-700",
  //   },

  //   {
  //     title: "Total Items Listed",
  //     value: cardData?.totalItemListed,
  //     icon: <FiPackage className="w-5 h-5" />,
  //     description: "Overall numbers till date",
  //     bgColor: "bg-white",
  //     iconColor: "bg-sky-700/10 text-sky-700",
  //   },
  //   {
  //     title: "Pending Requests",
  //     value: cardData?.pendingRequests,
  //     icon: <FiClock className="w-5 h-5" />,
  //     description: "Overall numbers till date",
  //     bgColor: "bg-white",
  //     iconColor: "bg-red-700/10 text-red-700",
  //   },
  //   {
  //     title: "Total Deal Cancelled",
  //     value: cardData?.totalDealCancelled,
  //     icon: <RxCross1 className="w-5 h-5" />,
  //     description: "Overall numbers till date",
  //     bgColor: "bg-white",
  //     iconColor: "bg-blue-700/10 text-blue-700",
  //   },

  // ];

  const cards = [
    {
      title: "Total Contributions",
      value: cardData?.totalContributions,
      icon: <FiDollarSign className="w-5 h-5" />,
      description: "Overall numbers till date",
      bgColor: "bg-white",
      iconColor: "bg-purple-700/10 text-purple-700",
    },
    // {
    //   title: "Total Users",
    //   value: cardData?.totalUsers,
    //   icon: <FiUsers className="w-5 h-5" />,
    //   description: "Overall numbers till date",
    //   bgColor: "bg-white",
    //   iconColor: "bg-orange-700/10 text-orange-700",
    // },
    // {
    //   title: "Total Items Listed",
    //   value: cardData?.totalItemListed,
    //   icon: <FiPackage className="w-5 h-5" />,
    //   description: "Overall numbers till date",
    //   bgColor: "bg-white",
    //   iconColor: "bg-sky-700/10 text-sky-700",
    // },
    {
      title: "Total Claimed Items",
      value: cardData?.totalClaimedItems,
      icon: <FiDollarSign className="w-5 h-5" />,
      description: "Overall numbers till date",
      bgColor: "bg-white",
      iconColor: "bg-green-700/10 text-green-700",
    },

    {
      title: "Total Users",
      value: cardData?.totalUsers,
      icon: <FiUsers className="w-5 h-5" />,
      description: "Overall numbers till date",
      bgColor: "bg-white",
      iconColor: "bg-orange-700/10 text-orange-700",
    },
    // {
    //   title: "Pending Requests",
    //   value: cardData?.pendingRequests,
    //   icon: <FiClock className="w-5 h-5" />,
    //   description: "Overall numbers till date",
    //   bgColor: "bg-white",
    //   iconColor: "bg-red-700/10 text-red-700",
    // },
    {
      title: "Pending KYC Approval",
      value: cardData?.pendingKYCApproval,
      icon: <FiClock className="w-5 h-5" />,
      description: "Overall numbers till date",
      bgColor: "bg-white",
      iconColor: "bg-indigo-700/10 text-indigo-700",
    },
  ];

  const otherCards = [
    {
      title: "Total Claimed Value",
      value: cardData?.totalClaimedValue,
      icon: <FiDollarSign className="w-5 h-5" />,
      description: "Overall numbers till date",
      bgColor: "bg-white",
      iconColor: "bg-cyan-700/10 text-cyan-700",
    },
    {
      title: "Total Available Items",
      value: cardData?.totalAvailableItems,
      icon: <FiPackage className="w-5 h-5" />,
      description: "Overall numbers till date",
      bgColor: "bg-white",
      iconColor: "bg-sky-700/10 text-sky-700",
    },
    {
      title: "Total Deal Cancelled",
      value: cardData?.totalDealCancelled,
      icon: <RxCross1 className="w-5 h-5" />,
      description: "Overall numbers till date",
      bgColor: "bg-white",
      iconColor: "bg-blue-700/10 text-blue-700",
    },
  ];

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-4 gap-4">
        {cards.map((card: any, index) => (
          <StatCard
            key={index}
            title={card.title}
            value={card.value}
            icon={card.icon}
            description={card.description}
            bgColor={card.bgColor}
            iconColor={card.iconColor}
          />
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-4">
        {otherCards.map((card: any, index) => (
          <StatCard
            key={index}
            title={card.title}
            value={card.value}
            icon={card.icon}
            description={card.description}
            bgColor={card.bgColor}
            iconColor={card.iconColor}
          />
        ))}
      </div>
    </>
  );
};

export default StatisticsCards;
