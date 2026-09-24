// Dashboard component types

export interface DashboardStatistics {
  totalUsers: number;
  totalDonations: number;
  equipmentListed: number;
  pendingKyc: number;
  usersTrend?: TrendData;
  donationsTrend?: TrendData;
  equipmentTrend?: TrendData;
  kycTrend?: TrendData;
}

export interface TrendData {
  value: string;
  isPositive: boolean;
}

export interface StatisticsChartData {
  months: string[];
  activeListings: number[];
  donations: number[];
}

export interface DonationLifecycleData {
  name: string;
  value: number;
  color: string;
}

export interface EquipmentStatusData {
  categories: string[];
  pending: number[];
  completed: number[];
  changed: number[];
}

export interface RecentDonation {
  id: number;
  equipmentName: string;
  supporter: string;
  recipient: string;
  status: "Completed" | "Pending" | "In Progress";
  submittedDate: string;
}

export interface PendingKyc {
  id: number;
  organizationName: string;
  role: "Recipient" | "Supporter" | "Organization";
  submittedDate: string;
  daysPending: number;
}

export interface DashboardPeriod {
  value: string;
  label: string;
}

export interface DashboardApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
  error?: string;
}

// API endpoint types
export interface DashboardEndpoints {
  statistics: string;
  statisticsChart: string;
  donationLifecycle: string;
  equipmentStatus: string;
  recentDonations: string;
  pendingKyc: string;
}

// Chart configuration types
export interface ChartColors {
  primary: string;
  secondary: string;
  success: string;
  warning: string;
  error: string;
  info: string;
  light: string;
  dark: string;
}

export interface StatusColors {
  active: string;
  pending: string;
  completed: string;
  rejected: string;
  approved: string;
}
