"use client";

import React, { useEffect, useState } from "react";
import CustomText from "@/commonUI/Text";
import { FiUsers, FiPackage, FiDollarSign, FiClock, FiCheckCircle } from "react-icons/fi";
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
      className={`${bgColor} rounded-2xl p-6 shadow-[0_2px_10px_rgb(0,0,0,0.04)] hover:shadow-[0_10px_30px_rgb(0,0,0,0.08)] hover:-translate-y-1 transition-all duration-300 border border-gray-100 relative overflow-hidden group`}
    >
      {/* Decorative gradient blob on hover */}
      <div className="absolute top-0 right-0 -mt-4 -mr-4 w-32 h-32 bg-gradient-to-br from-current to-transparent opacity-0 group-hover:opacity-[0.03] transition-opacity duration-500 rounded-full blur-2xl pointer-events-none"></div>

      <div className="flex items-start justify-between relative z-10">
        {/* Left side content */}
        <div className="flex-1">
          <CustomText className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-2">
            {title}
          </CustomText>
          <div className="flex items-center gap-2">
            <CustomText className="text-3xl font-extrabold text-gray-800 mb-1">
              {typeof value === "number" ? value.toLocaleString() : value || "0"}
            </CustomText>
          </div>
          <CustomText className="text-xs text-gray-400 mt-2 font-medium">
            {description}
          </CustomText>
        </div>

        {/* Right side icon */}
        <div
          className={`w-14 h-14 ml-4 flex justify-center items-center rounded-2xl shadow-sm group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300 ${iconColor}`}
        >
          {icon}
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
      title: "Total Revenue / Fees",
      value: cardData?.totalContributions,
      icon: <FiDollarSign className="w-6 h-6" />,
      description: "Overall fees collected till date",
      bgColor: "bg-white",
      iconColor: "bg-purple-700/10 text-purple-700",
    },
    {
      title: "Total Students",
      value: cardData?.totalClaimedItems,
      icon: <FiUsers className="w-6 h-6" />,
      description: "Enrolled students across all classes",
      bgColor: "bg-white",
      iconColor: "bg-green-700/10 text-green-700",
    },
    {
      title: "Total Staff & Teachers",
      value: cardData?.totalUsers,
      icon: <FiUsers className="w-6 h-6" />,
      description: "Active staff members",
      bgColor: "bg-white",
      iconColor: "bg-orange-700/10 text-orange-700",
    },
    {
      title: "Pending Admissions",
      value: cardData?.pendingKYCApproval,
      icon: <FiClock className="w-6 h-6" />,
      description: "Applications awaiting approval",
      bgColor: "bg-white",
      iconColor: "bg-indigo-700/10 text-indigo-700",
    },
  ];

  const otherCards = [
    {
      title: "Outstanding Dues",
      value: cardData?.totalClaimedValue,
      icon: <FiDollarSign className="w-6 h-6" />,
      description: "Pending fee collections",
      bgColor: "bg-white",
      iconColor: "bg-cyan-700/10 text-cyan-700",
    },
    {
      title: "Active Classes & Courses",
      value: cardData?.totalAvailableItems,
      icon: <FiPackage className="w-6 h-6" />,
      description: "Total ongoing academic sessions",
      bgColor: "bg-white",
      iconColor: "bg-sky-700/10 text-sky-700",
    },
    {
      title: "Dropped Students",
      value: cardData?.totalDealCancelled,
      icon: <RxCross1 className="w-6 h-6" />,
      description: "Cancelled or withdrawn admissions",
      bgColor: "bg-white",
      iconColor: "bg-red-700/10 text-red-700",
    },
    {
      title: "Average Attendance",
      value: cardData?.averageAttendance,
      icon: <FiCheckCircle className="w-6 h-6" />,
      description: "Overall daily student presence",
      bgColor: "bg-white",
      iconColor: "bg-emerald-700/10 text-emerald-700",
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

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-4 gap-4">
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
