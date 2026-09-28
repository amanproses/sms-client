"use client";

import React, { useState } from "react";
import { useDashboardData } from "../hooks/useDashboardData";
import { dashboardPeriods } from "../data/mockData";
import CustomText from "@/commonUI/Text";
import CustomLoading from "@/commonUI/Loading";
import StatisticsCards from "./components/StatisticsCards";
import RecentRequestsGrid from "./components/RecentRequestsGrid";
import UserGrid from "./components/UserGrid";
import TicketGrid from "./components/TicketGrid";
import { LuRefreshCw } from "react-icons/lu";

function AdminDashboard() {
  const [selectedPeriod, setSelectedPeriod] = useState(dashboardPeriods[1]); // Default to "This Month"

  // Use dashboard data hook
  const { data, loading, error, refreshData } = useDashboardData(
    selectedPeriod.value
  );

  const [isRefreshing, setIsRefreshing] = useState(false);

  // Refresh dashboard data
  const refreshDashboard = () => {
    setIsRefreshing(true);
    refreshData();
    // Stop rotating after 1 second for visual feedback if loading state doesn't take over
    setTimeout(() => {
      setIsRefreshing(false);
    }, 1000);
  };

  // Show loading state
  if (loading) {
    return (
      <div className="py-6 bg-pageBackground min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center h-96">
            <CustomLoading />
          </div>
        </div>
      </div>
    );
  }

  // Show error state
  if (error) {
    return (
      <div className="py-6 bg-pageBackground min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center h-96">
            <div className="text-center">
              <CustomText className="text-red-600 text-lg mb-4">
                Error loading dashboard data: {error}
              </CustomText>
              <button onClick={refreshDashboard} className="btn btn-primary">
                Retry
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="py-8 bg-[#F8FAFC] min-h-screen">
      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-8">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <div>
            <h1 className="text-3xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-600 tracking-tight">
              Admin Dashboard
            </h1>
            <CustomText className="text-sm text-gray-500 mt-1 font-medium">
              Overview of your platform's activities and metrics
            </CustomText>
          </div>
          
          <div className="flex items-center gap-3">
            <button 
              onClick={refreshDashboard} 
              className="flex items-center gap-2 px-5 py-2.5 bg-primary text-white rounded-xl hover:bg-primary/90 transition-all font-medium text-sm shadow-[0_4px_14px_0_rgb(0,118,255,0.39)] hover:shadow-[0_6px_20px_rgba(0,118,255,0.23)] hover:-translate-y-0.5 cursor-pointer"
            >
              Refresh Data <LuRefreshCw className={isRefreshing ? "animate-spin" : ""} />
            </button>
          </div>
        </div>

        {/* Statistics Section */}
        <div className="flex flex-col gap-6">
          <div className="flex items-center gap-2 px-2">
            <div className="w-1.5 h-6 bg-primary rounded-full"></div>
            <h2 className="text-xl font-bold text-gray-800">Platform Statistics</h2>
          </div>
          <StatisticsCards />
        </div>

        {/* Grids Section */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 mt-4">
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2 px-2">
              <div className="w-1.5 h-6 bg-purple-500 rounded-full"></div>
              <h2 className="text-xl font-bold text-gray-800">Recent Requests</h2>
            </div>
            <div className="bg-white rounded-2xl p-2 shadow-sm border border-gray-100 h-full">
              <RecentRequestsGrid />
            </div>
          </div>
          
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2 px-2">
              <div className="w-1.5 h-6 bg-orange-500 rounded-full"></div>
              <h2 className="text-xl font-bold text-gray-800">Recent Users</h2>
            </div>
            <div className="bg-white rounded-2xl p-2 shadow-sm border border-gray-100 h-full">
              <UserGrid />
            </div>
          </div>
        </div>

        {/* Full Width Tickets Grid */}
        <div className="flex flex-col gap-4 mt-4 mb-10">
          <div className="flex items-center gap-2 px-2">
            <div className="w-1.5 h-6 bg-sky-500 rounded-full"></div>
            <h2 className="text-xl font-bold text-gray-800">Support Tickets</h2>
          </div>
          <div className="bg-white rounded-2xl p-2 shadow-sm border border-gray-100">
            <TicketGrid />
          </div>
        </div>

      </div>
    </div>
  );
}

export default AdminDashboard;
