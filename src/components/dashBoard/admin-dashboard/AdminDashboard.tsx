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

function AdminDashboard() {
  const [selectedPeriod, setSelectedPeriod] = useState(dashboardPeriods[1]); // Default to "This Month"

  // Use dashboard data hook
  const { data, loading, error, refreshData } = useDashboardData(
    selectedPeriod.value
  );

  // Refresh dashboard data
  const refreshDashboard = () => {
    refreshData();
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
    <>
      <div className="grid grid-cols-12 gap-4 items-stretch">
        {/* Left Side */}
        <div className="col-span-12 lg:col-span-12 flex flex-col gap-6 h-full">
          {/* Statistics Cards Row */}
          <StatisticsCards />
          {/* Left Column - Statistics Chart (spans 2 columns) */}

          {/* {data.statisticsChart && (
            <StatisticsChart data={data.statisticsChart} />
          )} */}
        </div>

        {/* Right Side */}
        {/* <div className="col-span-12 lg:col-span-4 flex flex-col gap-6 h-full">
          {data.donationLifecycle && (
            <DonationLifecycleChart data={data.donationLifecycle} />
          )}
        </div> */}
      </div>

      {/* Bottom Section - Data Grids */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 my-6">
        {/* Recent Donations Grid */}
        <RecentRequestsGrid />
        {/* Pending KYC Grid */}
        <UserGrid />
      </div>
      <div>
        <TicketGrid />
      </div>
    </>
  );
}

export default AdminDashboard;
