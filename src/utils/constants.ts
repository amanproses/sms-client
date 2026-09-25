import environment, { env } from "../environment";
import configFunc from "./config";
const config = configFunc(environment);

export const NODE_API_URL = config.ApiUrl;

export const TOKEN_PREFIX = `THE_RINGS_TOKEN`;
export const MENU_PREFIX = `THE_RINGS_MENU`;
export const FLAT_MENU = `THE_RINGS_FLAT_MENU`;
export const USER_DATA = `THE_RINGS_USER_DATA`;
export const NOTIFICATION_COUNT = `THE_RINGS_NOTIFICATION_COUNT`;

export type pageTypes = "list" | "add" | "edit" | "view";

export const ItemsPerPage = [10, 20, 30, 50, 100, 300];
export const DefaultItemsPerPage = 10;

export const publicPathName = `${config.publicBasePath}`;

export const routeBaseUrl = `${config.baseUrl}`;

export const websiteUrl = `${config.websiteUrl}`;

export const adminUrl = `${config.adminURL}`;

export const INITIAL_PAGE = 1;
export const INITIAL_LIMIT = 10;
export const MONTHS_IN_A_YEAR = 12;
export const DEFAULT_INFLATION_RATE = 0;
export const INFLATION_RATE = 6;
export const max1MBSizeInBytes = 1 * 1024 * 1024;

export const PAN_NO_REGEX = /^([A-Z]){5}([0-9]){4}([A-Z]){1}?$/;
export const AGE_REGEX = /^([0-9]){2}?$/;
export const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
// export const MOBILE_REGEX = /^(\+\d{1,3}[- ]?)?\d{10}$/;
export const MOBILE_REGEX = /^[0-9+\-() ]+$/;

export const convertToCrores = (number: number) => {
  const crore = 10000000; // 1 crore is 10 million
  const crores = number / crore;
  return crores?.toFixed(2); // Returns the number in crores rounded to 2 decimal places
};

export const toFixedDataForReturn = (number: number) => {
  // console.log(number, 'number');

  return number ? `${number?.toFixed(2)}%` : "--";
};

export const showArraow = (returnNumber: number, categoryNumber: number) => {
  let ratio: any =
    categoryNumber && categoryNumber > 0
      ? ((returnNumber - categoryNumber) / categoryNumber) * 100
      : returnNumber;
  ratio = ratio?.toFixed(2);
  if (ratio >= 10) {
    return "#056106";
  } else if (5 <= ratio || ratio >= 9.99) {
    return "#00ff00";
  } else if (0 <= ratio || ratio >= 4.99) {
    return "#ffff00";
  } else if (-5 <= ratio || ratio >= -0.99) {
    return "#f79b00";
  } else if (ratio < -5) {
    return "#ff0000";
  }
};

export const formatNumber = (value: any) => {
  if (Number.isInteger(value)) {
    return value.toString(); // Return as string without decimals
  } else {
    return value.toFixed(2); // Return with 2 decimal places
  }
};

export const toFixedData = (number: number) => {
  return number ? number?.toFixed(2) : 0;
};

export const formatTime = (time: any) => {
  const minutes = Math.floor(time / 60);
  const seconds = time % 60;
  return `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;
};

export const phoneRegExp = /^\d{10}$/;
export const phoneReg12DegExp = /^\d{12}$/;

export const ROLE: any = {
  SUPER_ADMIN: 1,
  ADMIN: 2,
  ORGANIZATION: 3,
  INDIVIDUAL: 4,
};

export const getDashboardPeriodList = [
  { value: "week", label: "This Week" },
  { value: "month", label: "This Month" },
  { value: "year", label: "This Year" },
];

export const REGISTRATION_STEP = {
  PersonalDetail: 1,
  ContactPersonDetail: 2,
  OTPVerify: 3,
  CreatePassword: 4,
  KYCProsess: 5,
};

export const ITEM_STATUS = {
  Available: "Available",
  Reserved: "Reserved",
  Unavailable: "Unavailable",
  Expired: "Expired",
  Draft: "Draft",
  Withdrawn: "Withdrawn",
  Removed: "Removed",
  Claimed: "Claimed",
};

export const DEAL_STATUS = {
  Requested: "Requested",
  Deal_Accepted: "Accepted",
  Claimed: "Claimed",
  Deal_Cancelled: "Cancelled",
  Declined: "Declined",
};


export const KYC_STATUS = {
  Submitted: "Submitted",
  Approved: "Approved",
  Rejected: "Rejected",
  NeedsAction: "Needs Action",
  NotSubmitted: "Not Submitted",
};