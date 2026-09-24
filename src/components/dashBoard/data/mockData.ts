// Mock data for dashboard components

export const mockStatisticsData = {
  totalUsers: 2500,
  totalDonations: 4000,
  equipmentListed: 5700,
  pendingKyc: 100,
  usersTrend: { value: "0.25%", isPositive: true },
  donationsTrend: { value: "0.25%", isPositive: true },
  equipmentTrend: { value: "0.25%", isPositive: true },
  kycTrend: { value: "0.25%", isPositive: true },
};

export const mockStatisticsChartData = {
  months: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
  activeListings: [2800, 3200, 3100, 3400, 3600, 3800, 3900, 4100, 4000, 4200, 4300, 4000],
  donations: [1800, 2100, 2300, 2200, 2500, 2700, 2900, 3100, 3000, 3200, 3300, 3500],
};

export const mockDonationLifecycleData = [
  { name: "Active Listings", value: 28, color: "#4285f4" },
  { name: "Pending Requests", value: 12, color: "#ff9800" },
  { name: "Contributions", value: 8, color: "#52b788" },
  { name: "Changed Decisions", value: 6, color: "#9c27b0" },
];

export const mockEquipmentStatusData = {
  categories: ["Medical Equipment", "Educational Tools", "Sports Equipment", "Technology", "Furniture"],
  pending: [12, 8, 15, 10, 5],
  completed: [25, 18, 30, 22, 12],
  changed: [5, 3, 8, 6, 2],
};

// Mock data for DataGrid components (this would typically come from API)
export const mockRecentDonationsData = [
  {
    id: 1,
    equipmentName: "Optimist Dinghy",
    supporter: "Ocean Breeze",
    recipient: "Sunrise Youth",
    status: "Completed",
    submittedDate: "2025-09-01",
  },
  {
    id: 2,
    equipmentName: "Laser Sailboat",
    supporter: "Windy Waters",
    recipient: "Evening Star",
    status: "Completed",
    submittedDate: "2025-09-01",
  },
  {
    id: 3,
    equipmentName: "Catamaran",
    supporter: "Gentle Waves",
    recipient: "Dusk Wanderer",
    status: "Completed",
    submittedDate: "2025-09-01",
  },
];

export const mockPendingKycData = [
  {
    id: 1,
    organizationName: "Waveriders Federation",
    role: "Recipient",
    submittedDate: "2025-09-01",
    daysPending: 5,
  },
  {
    id: 2,
    organizationName: "Ocean Explorers Alliance",
    role: "Supporter",
    submittedDate: "2025-09-01",
    daysPending: 3,
  },
  {
    id: 3,
    organizationName: "Seafarers United",
    role: "Recipient",
    submittedDate: "2025-09-01",
    daysPending: 8,
  },
];

// Dashboard period options
export const dashboardPeriods = [
  { value: "week", label: "This Week" },
  { value: "month", label: "This Month" },
  { value: "year", label: "This Year" },
];

// Status color mappings
export const statusColors = {
  active: "#52b788",
  pending: "#ff9800",
  completed: "#023e8a",
  rejected: "#e91e63",
  approved: "#4caf50",
};

// Chart color palette
export const chartColors = {
  primary: "#023e8a",
  secondary: "#233b74",
  success: "#52b788",
  warning: "#ff9800",
  error: "#e91e63",
  info: "#2196f3",
  light: "#f8f9fa",
  dark: "#343a40",
};
