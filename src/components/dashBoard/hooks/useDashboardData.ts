import { useState, useEffect, useCallback } from "react";
import {
  DashboardStatistics,
  StatisticsChartData,
  DonationLifecycleData,
  EquipmentStatusData,
  RecentDonation,
  PendingKyc,
} from "../types/dashboard.types";
import {
  fetchDashboardStatistics,
  fetchStatisticsChartData,
  fetchDonationLifecycleData,
  fetchEquipmentStatusData,
  fetchRecentDonationsData,
  fetchPendingKycData,
  fetchAllDashboardData,
} from "../services/dashboardApi";

interface DashboardData {
  statistics: DashboardStatistics | null;
  statisticsChart: StatisticsChartData | null;
  donationLifecycle: DonationLifecycleData[] | null;
  equipmentStatus: EquipmentStatusData | null;
  recentDonations: RecentDonation[] | null;
  pendingKyc: PendingKyc[] | null;
}

interface UseDashboardDataReturn {
  data: DashboardData;
  loading: boolean;
  error: string | null;
  refreshData: () => Promise<void>;
  refreshStatistics: () => Promise<void>;
  refreshCharts: () => Promise<void>;
  refreshGrids: () => Promise<void>;
}

export const useDashboardData = (
  period: string = "month",
  autoRefresh: boolean = false,
  refreshInterval: number = 300000 // 5 minutes
): UseDashboardDataReturn => {
  const [data, setData] = useState<DashboardData>({
    statistics: null,
    statisticsChart: null,
    donationLifecycle: null,
    equipmentStatus: null,
    recentDonations: null,
    pendingKyc: null,
  });
  
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch all dashboard data
  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      
      const dashboardData = await fetchAllDashboardData(period);
      
      setData({
        statistics: dashboardData.statistics,
        statisticsChart: dashboardData.statisticsChart,
        donationLifecycle: dashboardData.donationLifecycle,
        equipmentStatus: dashboardData.equipmentStatus,
        recentDonations: dashboardData.recentDonations,
        pendingKyc: dashboardData.pendingKyc,
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred");
      console.error("Error fetching dashboard data:", err);
    } finally {
      setLoading(false);
    }
  }, [period]);

  // Refresh all data
  const refreshData = useCallback(async () => {
    await fetchData();
  }, [fetchData]);

  // Refresh only statistics
  const refreshStatistics = useCallback(async () => {
    try {
      const statistics = await fetchDashboardStatistics(period);
      setData(prev => ({ ...prev, statistics }));
    } catch (err) {
      console.error("Error refreshing statistics:", err);
    }
  }, [period]);

  // Refresh only charts
  const refreshCharts = useCallback(async () => {
    try {
      const [statisticsChart, donationLifecycle, equipmentStatus] = await Promise.all([
        fetchStatisticsChartData(period),
        fetchDonationLifecycleData(period),
        fetchEquipmentStatusData(period),
      ]);
      
      setData(prev => ({
        ...prev,
        statisticsChart,
        donationLifecycle,
        equipmentStatus,
      }));
    } catch (err) {
      console.error("Error refreshing charts:", err);
    }
  }, [period]);

  // Refresh only grids
  const refreshGrids = useCallback(async () => {
    try {
      const [recentDonations, pendingKyc] = await Promise.all([
        fetchRecentDonationsData(),
        fetchPendingKycData(),
      ]);
      
      setData(prev => ({
        ...prev,
        recentDonations,
        pendingKyc,
      }));
    } catch (err) {
      console.error("Error refreshing grids:", err);
    }
  }, []);

  // Initial data fetch
  useEffect(() => {
    fetchData();
  }, [fetchData]);

  // Auto refresh setup
  useEffect(() => {
    if (!autoRefresh) return;

    const interval = setInterval(() => {
      refreshData();
    }, refreshInterval);

    return () => clearInterval(interval);
  }, [autoRefresh, refreshInterval, refreshData]);

  return {
    data,
    loading,
    error,
    refreshData,
    refreshStatistics,
    refreshCharts,
    refreshGrids,
  };
};
