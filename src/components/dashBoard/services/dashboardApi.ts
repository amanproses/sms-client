import api from "@/utils/api";
import {
  DashboardStatistics,
  StatisticsChartData,
  DonationLifecycleData,
  EquipmentStatusData,
  RecentDonation,
  PendingKyc,
  DashboardApiResponse,
} from "../types/dashboard.types";

// Mock data imports (for development)
import {
  mockStatisticsData,
  mockStatisticsChartData,
  mockDonationLifecycleData,
  mockEquipmentStatusData,
  mockRecentDonationsData,
  mockPendingKycData,
} from "../data/mockData";

// API endpoints
const ENDPOINTS = {
  statistics: "/api/dashboard/statistics",
  statisticsChart: "/api/dashboard/statistics-chart",
  donationLifecycle: "/api/dashboard/donation-lifecycle",
  equipmentStatus: "/api/dashboard/equipment-status",
  recentDonations: "/api/dashboard/recent-donations",
  pendingKyc: "/api/dashboard/pending-kyc",
};

// Environment flag to use mock data or real API
const USE_MOCK_DATA = process.env.NODE_ENV === "development" || true; // Set to false when API is ready

/**
 * Fetch dashboard statistics
 */
export const fetchDashboardStatistics = async (
  period: string = "month"
): Promise<DashboardStatistics> => {
  if (USE_MOCK_DATA) {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));
    return mockStatisticsData;
  }

  try {
    const response = await api.get<DashboardApiResponse<DashboardStatistics>>(
      ENDPOINTS.statistics,
      {
        params: { period },
      }
    );
    return response.data.data;
  } catch (error) {
    console.error("Error fetching dashboard statistics:", error);
    throw error;
  }
};

/**
 * Fetch statistics chart data
 */
export const fetchStatisticsChartData = async (
  period: string = "month"
): Promise<StatisticsChartData> => {
  if (USE_MOCK_DATA) {
    await new Promise(resolve => setTimeout(resolve, 300));
    return mockStatisticsChartData;
  }

  try {
    const response = await api.get<DashboardApiResponse<StatisticsChartData>>(
      ENDPOINTS.statisticsChart,
      {
        params: { period },
      }
    );
    return response.data.data;
  } catch (error) {
    console.error("Error fetching statistics chart data:", error);
    throw error;
  }
};

/**
 * Fetch donation lifecycle data
 */
export const fetchDonationLifecycleData = async (
  period: string = "month"
): Promise<DonationLifecycleData[]> => {
  if (USE_MOCK_DATA) {
    await new Promise(resolve => setTimeout(resolve, 400));
    return mockDonationLifecycleData;
  }

  try {
    const response = await api.get<DashboardApiResponse<DonationLifecycleData[]>>(
      ENDPOINTS.donationLifecycle,
      {
        params: { period },
      }
    );
    return response.data.data;
  } catch (error) {
    console.error("Error fetching donation lifecycle data:", error);
    throw error;
  }
};

/**
 * Fetch equipment status data
 */
export const fetchEquipmentStatusData = async (
  period: string = "month"
): Promise<EquipmentStatusData> => {
  if (USE_MOCK_DATA) {
    await new Promise(resolve => setTimeout(resolve, 350));
    return mockEquipmentStatusData;
  }

  try {
    const response = await api.get<DashboardApiResponse<EquipmentStatusData>>(
      ENDPOINTS.equipmentStatus,
      {
        params: { period },
      }
    );
    return response.data.data;
  } catch (error) {
    console.error("Error fetching equipment status data:", error);
    throw error;
  }
};

/**
 * Fetch recent donations data
 */
export const fetchRecentDonationsData = async (
  limit: number = 10
): Promise<RecentDonation[]> => {
  if (USE_MOCK_DATA) {
    await new Promise(resolve => setTimeout(resolve, 200));
    return mockRecentDonationsData;
  }

  try {
    const response = await api.get<DashboardApiResponse<RecentDonation[]>>(
      ENDPOINTS.recentDonations,
      {
        params: { limit },
      }
    );
    return response.data.data;
  } catch (error) {
    console.error("Error fetching recent donations data:", error);
    throw error;
  }
};

/**
 * Fetch pending KYC data
 */
export const fetchPendingKycData = async (
  limit: number = 10
): Promise<PendingKyc[]> => {
  if (USE_MOCK_DATA) {
    await new Promise(resolve => setTimeout(resolve, 250));
    return mockPendingKycData;
  }

  try {
    const response = await api.get<DashboardApiResponse<PendingKyc[]>>(
      ENDPOINTS.pendingKyc,
      {
        params: { limit },
      }
    );
    return response.data.data;
  } catch (error) {
    console.error("Error fetching pending KYC data:", error);
    throw error;
  }
};

/**
 * Fetch all dashboard data at once
 */
export const fetchAllDashboardData = async (period: string = "month") => {
  try {
    const [
      statistics,
      statisticsChart,
      donationLifecycle,
      equipmentStatus,
      recentDonations,
      pendingKyc,
    ] = await Promise.all([
      fetchDashboardStatistics(period),
      fetchStatisticsChartData(period),
      fetchDonationLifecycleData(period),
      fetchEquipmentStatusData(period),
      fetchRecentDonationsData(),
      fetchPendingKycData(),
    ]);

    return {
      statistics,
      statisticsChart,
      donationLifecycle,
      equipmentStatus,
      recentDonations,
      pendingKyc,
    };
  } catch (error) {
    console.error("Error fetching all dashboard data:", error);
    throw error;
  }
};

/**
 * KYC Actions
 */
export const approveKyc = async (id: number): Promise<boolean> => {
  if (USE_MOCK_DATA) {
    await new Promise(resolve => setTimeout(resolve, 1000));
    // console.log(`KYC approved for ID: ${id}`);
    return true;
  }

  try {
    const response = await api.post(`/api/kyc/${id}/approve`);
    return response.data.success;
  } catch (error) {
    // console.error("Error approving KYC:", error);
    throw error;
  }
};

export const rejectKyc = async (id: number, reason?: string): Promise<boolean> => {
  if (USE_MOCK_DATA) {
    await new Promise(resolve => setTimeout(resolve, 1000));
    // console.log(`KYC rejected for ID: ${id}, reason: ${reason}`);
    return true;
  }

  try {
    const response = await api.post(`/api/kyc/${id}/reject`, { reason });
    return response.data.success;
  } catch (error) {
    console.error("Error rejecting KYC:", error);
    throw error;
  }
};
