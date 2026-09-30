import CryptoJS from "crypto-js";
import toast from "react-hot-toast";
import environment from "../environment";
import config from "./config";
import { MENU_PREFIX } from "./constants";
import { format, isToday, isYesterday, differenceInYears, differenceInMonths, differenceInDays } from "date-fns";

export const calculateAge = (dobString: string | Date): string => {
  if (!dobString) return "";
  const dob = new Date(dobString);
  if (isNaN(dob.getTime())) return "";

  const now = new Date();
  if (dob > now) return ""; // Handle future dates

  const years = differenceInYears(now, dob);
  
  const dateAfterYears = new Date(dob);
  dateAfterYears.setFullYear(dob.getFullYear() + years);
  const months = differenceInMonths(now, dateAfterYears);
  
  const dateAfterMonths = new Date(dateAfterYears);
  dateAfterMonths.setMonth(dateAfterYears.getMonth() + months);
  const days = differenceInDays(now, dateAfterMonths);

  const parts = [];
  if (years > 0) parts.push(`${years} yr${years !== 1 ? 's' : ''}`);
  if (months > 0) parts.push(`${months} mo${months !== 1 ? 's' : ''}`);
  if (days > 0 || (years === 0 && months === 0)) parts.push(`${days} day${days !== 1 ? 's' : ''}`);

  return parts.join(" ");
};

export const getMaxDateForAge = (minAge: number = 18): string => {
  const date = new Date();
  date.setFullYear(date.getFullYear() - minAge);
  return format(date, "yyyy-MM-dd");
};

export const setLS = (key: string, data: any) => {
  localStorage.setItem(key, JSON.stringify(data));
};

export const getLS = (key: string) => {
  let data = localStorage?.getItem(key);
  if (data) {
    return JSON.parse(data);
  }
  return null;
};

export const removeLS = (key: string) => {
  localStorage.removeItem(key);
};

export const remove_All_LS = () => {
  localStorage.clear();
};

//validate fields if empty or not
export const validFields = (fields: any) => {
  let i = 0;
  let arr = Object.values(fields);
  let len = arr.length;
  let result = true;
  while (i < len) {
    if (!arr[i]) {
      result = false;
      break;
    }
    i++;
  }

  return result;
};

export const toastAlert = (type: string, msg: string) => {
  if (type == "success") return toast.success(msg);
  else if (type == "warn") return toast(msg, { icon: '⚠️' });
  else if (type == "error") return toast.error(msg);
  else if (type == "info") return toast(msg);
  else return toast.dismiss();
};

//validate email
export const validateEmail = (email: string) => {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
};

// for formate date
export const dateFormater = (dateValue: Date) => {
  return new Date(dateValue).toLocaleDateString("en-GB");
};

// for yes no date
export const yesnoFormater = (yesNoValue: 0 | 1) => {
  return yesNoValue == 0 ? "No" : "Yes";
};

export const formatDate = (date: any, format: string = "") => {
  var d = new Date(date),
    month = "" + (d.getMonth() + 1),
    day = "" + d.getDate(),
    year = d.getFullYear();

  if (month.length < 2) month = "0" + month;
  if (day.length < 2) day = "0" + day;

  if (format == "m-d-y") {
    return [month, year, day].join("-");
  } else if (format == "d-m-y") {
    return [day, month, year].join("-");
  } else if (format == "y-m-d") {
    return [year, month, day].join("-");
  } else if (format == "d-m") {
    return [day, month].join("-");
  } else if (format == "d/m/y") {
    return [day, month, year].join("/");
  } else {
    return [year, month, day].join("-");
  }
};
export const formatDateWIthMonthName = (date: any, format: string = "") => {
  var d: any = new Date(date),
    month = d.toLocaleString("default", { month: "long" }),
    day = d.getDate(),
    year = d.getFullYear();

  if (month.length < 2) month = "0" + month;
  if (day.length < 2) day = "0" + day;

  const nth = function (day: any) {
    if (day > 3 && day < 21) return (day = day + "th");
    switch (d % 10) {
      case 1:
        return (day = day + "st");
      case 2:
        return (day = day + "nd");
      case 3:
        return (day = day + "rd");
      default:
        return (day = day + "th");
    }
  };

  day = nth(day);

  if (format == "m-d-y") {
    return [month, year, day].join("-");
  } else if (format == "d-m-y") {
    return [day, month, year].join("-");
  } else if (format == "d-m") {
    return [day, month].join("-");
  } else if (format == "d/m/y") {
    return [day, month, year].join("/");
  } else if (format == "y/m/d") {
    return [year, month, day].join("-");
  } else {
    return [day, month, year].join(" ");
  }
};
export const formatDateWIthMonthNameShort = (
  date: any,
  format: string = ""
) => {
  var d = new Date(date),
    month = d.toLocaleString("default", { month: "short" }),
    day = "" + d.getDate(),
    year = d.getFullYear();

  if (month.length < 2) month = "0" + month;
  if (day.length < 2) day = "0" + day;

  if (format == "m-d-y") {
    return [month, year, day].join("-");
  } else if (format == "d-m-y") {
    return [day, month, year].join("-");
  } else if (format == "d-m") {
    return [day, month].join("-");
  } else if (format == "d/m/y") {
    return [day, month, year].join("/");
  } else {
    return [year, month, day].join("-");
  }
};

export const monthFromDate = (date: any) => {
  var d = new Date(date);
  let month = d.toLocaleString("default", { month: "short" });
  return month;
};

// generate unique number
export const getUniqueNumber = (prefix: string | null) => {
  var date = new Date();
  var components = [
    prefix,
    date.getFullYear(),
    date.getMonth(),
    date.getDate(),
    date.getHours(),
    date.getMinutes(),
    date.getSeconds(),
    date.getMilliseconds(),
  ];

  return components.join("");
};

// checking object is empty or not
export const isEmptyObj = (obj: any): boolean => {
  return Object.keys(obj).length === 0;
};

export const getAdminLink = (url: string) => {
  let c = config(environment);
  return `${c.adminURL}/#${url}`;
};

export const handleServerError = (error: any) => {
  if (!error || error == "undefined" || error == undefined) {
    toastAlert("error", "Somthing went wrong!");
  }

  if (error?.status === 409 || error?.status === 500) {
    toastAlert(
      "error",
      error?.data?.msg
        ? error?.data?.msg
        : error?.data
        ? error?.data
        : error?.msg
    );
  }

  if (error?.status === 404 || error?.status === 401 || error?.status === 400) {
    if (error.data) {
      toastAlert("error", error?.data);
    } else {
      toastAlert("error", error?.msg);
    }
  }

  if (error?.status === 422) {
    toastAlert("error", error?.data?.required?.errors[0]?.msg);
  }
};

export const dateFormateValue = (date: any) => {
  const inputDate = formatDate(date, "d-m-y");
  const dateParts: any = inputDate.split("-");

  const dateObj = new Date(dateParts[2], dateParts[1] - 1, dateParts[0]);
  const options: any = { day: "numeric", month: "long", year: "numeric" };

  const formattedDate = dateObj.toLocaleDateString("en-GB", options);

  return formattedDate;
};

export function convertTime(time: any) {
  return time.replace(":", ".");
}

export function formatMonthDate(dateString: any) {
  let date = new Date(dateString);
  let options: any = { day: "numeric", month: "long", year: "numeric" };
  let formattedDate = date.toLocaleDateString("en-US", options);

  // Convert the ordinal number for the day
  let day = date.getDate();
  let suffix = "";
  if (day === 1 || day === 21 || day === 31) {
    suffix = "st";
  } else if (day === 2 || day === 22) {
    suffix = "nd";
  } else if (day === 3 || day === 23) {
    suffix = "rd";
  } else {
    suffix = "th";
  }
  formattedDate = formattedDate.replace(/\d+/, (match) => match + suffix);

  return formattedDate;
}

///  start

export const formatDayWithSuffix = (dateString: any) => {
  const date = new Date(dateString);
  const day = date.getDate();

  let daySuffix;
  if (day === 1 || day === 21 || day === 31) {
    daySuffix = "st";
  } else if (day === 2 || day === 22) {
    daySuffix = "nd";
  } else if (day === 3 || day === 23) {
    daySuffix = "rd";
  } else {
    daySuffix = "th";
  }

  return `${day}${daySuffix}`;
};

export const formatDates = (startDate: any, endDate?: any) => {
  const start = new Date(startDate);
  const end = new Date(endDate ? endDate : "");

  const formattedStartDay = formatDayWithSuffix(startDate);
  let formattedEndDay: any;

  if (endDate) {
    formattedEndDay = formatDayWithSuffix(endDate);
  }

  const month = start.toLocaleString("default", { month: "short" });
  const year = start.getFullYear();

  return `${formattedStartDay}${formattedEndDay ? "," : ""} ${
    formattedEndDay ? formattedEndDay : ""
  } ${month} ${year}`; //example ->  05th, 30th June 2024
};

///// end

// Encryption function
export const encryptQuery = (query: any) => {
  const secretKey = "ob*proses"; // Replace with your secret key
  return CryptoJS.AES.encrypt(JSON.stringify(query), secretKey).toString();
};

// Decryption function (if needed)
export const decryptQuery = (encryptedQuery: any) => {
  const secretKey = "ob*proses"; // Replace with your secret key
  const bytes = CryptoJS.AES.decrypt(encryptedQuery, secretKey);
  return JSON.parse(bytes.toString(CryptoJS.enc.Utf8));
};

////  start  convert this formate  ->   05th June - 30th June 2024  /////////////

export function convertDate(startDate: any, endDate: any) {
  const monthNames = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  function formatDay(day: any) {
    if (day > 3 && day < 21) return day + "th"; // 11th, 12th, 13th
    switch (day % 10) {
      case 1:
        return day + "st";
      case 2:
        return day + "nd";
      case 3:
        return day + "rd";
      default:
        return day + "th";
    }
  }

  const start = new Date(startDate);
  const end = new Date(endDate);

  const startDay = formatDay(start.getDate());
  const startMonth = monthNames[start.getMonth()];

  const endDay = formatDay(end.getDate());
  const endMonth = monthNames[end.getMonth()];
  const endYear = end.getFullYear();

  const finalDate = `${startDay} ${startMonth} - ${endDay} ${endMonth} ${endYear}`;

  return `${finalDate ? finalDate : ""}`; //example ->  05th June - 30th June 2024
}

/////  end date //////////

export function convertOnlyEndDate(endDate: any) {
  const monthNames = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  function formatDay(day: any) {
    if (day > 3 && day < 21) return day + "th"; // 11th, 12th, 13th
    switch (day % 10) {
      case 1:
        return day + "st";
      case 2:
        return day + "nd";
      case 3:
        return day + "rd";
      default:
        return day + "th";
    }
  }

  // const start = new Date(startDate);
  const end = new Date(endDate);

  // const startDay = formatDay(start.getDate());
  // const startMonth = monthNames[start.getMonth()];

  const endDay = formatDay(end.getDate());
  const endMonth = monthNames[end.getMonth()];
  const endYear = end.getFullYear();

  return `${endDay} ${endMonth} ${endYear}`; //example ->  30th June 2024
}

//generate random 3 digit number
export const generateRandomThreeDigitNumber = (): string => {
  var length = 3,
    charset = "0123456789",
    retVal = "";
  for (var i = 0, n = charset.length; i < length; ++i) {
    retVal += charset.charAt(Math.floor(Math.random() * n));
  }
  return retVal;
};

export const delay = (time: number) => {
  return new Promise((res) => setTimeout(res, time, "done..."));
};

//get action permission using path
export const getActionPermission = (path: string): any => {
  let perm: any = null;
  if (!path) {
    return perm;
  }

  let MENU: any;
  // const MENU = getLS(MENU_PREFIX);
  if (typeof window !== "undefined") {
    MENU = localStorage.getItem(MENU_PREFIX);
  }

  // console.log(MENU, "MENUMENU")

  if (!MENU && !MENU?.length) {
    return perm;
  }

  JSON.parse(MENU).map((parent: any) => {
    if (parent?.children?.length) {
      parent.children.map((child: any) => {
        if (child.link == path) {
          perm = child?.permission || null;

          return;
        }
      });
    } else if (parent.link == path) {
      perm = parent?.permission || null;
      return;
    }
  });
  return perm;
};

export function dateFormat(date: any) {
  var currentDate = new Date(date);
  var day = currentDate.getDate();
  var month = currentDate.getMonth() + 1;
  var year = currentDate.getFullYear();
  return year + "-" + month + "-" + day;
}

export function addMonths(date: any, months: any) {
  date.setMonth(date.getMonth() + months);
  return date;
}

export const dateConvt = (val: any) => {
  let date;
  if (/^\d{4}-\d{2}-\d{2}$/.test(val)) {
    date = new Date(val); // Directly parse the string
  }
  // Check if the format is DD-MM-YYYY
  else if (/^\d{2}-\d{2}-\d{4}$/.test(val)) {
    const [day, month, year] = val.split("-");
    date = new Date(`${year}-${month}-${day}`);
  } else {
    date = new Date(NaN);
  }

  return `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`;
};

export const getCurrencySymbol = (currencyCode: string) => {
  switch (currencyCode) {
    case "INR":
      return "₹";
    case "USD":
      return "$";
    default:
      return "";
  }
};

export const getStatusColor = (status: string) => {
  // console.log(status, "status");
  switch (status) {
    case "Available":
      return "bg-[#52B788] text-white";
    case "Reserved":
      return "bg-[#007E9E] text-white";
    case "Expired":
      return "bg-red-800 text-white";
    case "Withdrawn":
      return "bg-red-800 text-white";
    case "Draft":
      return "bg-[#C8AE04] text-white";
    case "Claimed":
      return "bg-[#52B788] text-white";
    default:
      return "bg-gray-800 text-gray-100";
  }
};
export const getKycStatusColor = (status: string) => {
  // console.log(status, "status");
  switch (status) {
    case "Approved":
      return "text-green-600";
    case "Submitted":
      return " text-blue-600";
    case "Rejected":
    return " text-red-600";
    case "Needs Action":
      return " text-red-600";
    case "Not Submitted":
      return "text-gray-600";
  }
};

export const getStatusBadgeColor = (status: string) => {
  switch (status) {
    case "Available":
      return "bg-[#52B788]";
    case "Reserved":
      return "bg-[#007E9E]";
    case "Claimed":
      return "bg-[#52B788]";
    case "Expired":
      return "bg-red-600";
    case "Withdrawn":
      return "bg-red-600";
    case "Draft":
      return "bg-[#C8AE04]";
    default:
      return "bg-gray-600";
  }
};

export const getItemStatusColor = (status: string) => {
  switch (status) {
  case "Available":
    return "text-green-600"; // clearly active
  case "Reserved":
    return "text-[#007E9E]"; // reserved / in progress
  case "Claimed":
    return "text-[#52B788]"; // distinct green tone for completion
  case "Expired":
    return "text-red-600"; // alert / timed out
  case "Withdrawn":
    return "text-red-600"; // softer red to separate from expired
  case "Draft":
    return "text-amber-600"; // warm yellow = work in progress
  case "Unavailable":
    return "text-gray-600"; // neutral, inactive
  case "Removed":
    return "text-red-700"; // darker red = permanent removal
  case "Pending":
    return "text-yellow-600"; // waiting / not final
  default:
    return "text-gray-400"; // fallback / unknown
}

};

export const getDealColor = (deal: string) => {
  switch (deal) {
    case "Accepted":
      return "bg-green-600/10 text-[#008000]  border-green-600 ";
    case "Requested":
      return " bg-[#C8AE04]/10 border-[yellow-600]/10 text-[#C8AE04]";
    case "Cancelled":
      return "  bg-red-600/10  border-red-600 text-red-600";
    case "Declined":
      return "  bg-red-600/10  border-red-600 text-red-600";
    case "Expired":
      return "  bg-red-600/10  border-red-600 text-red-600";
    case "Claimed":
      return "bg-green-600/10  border-green-600 text-[#008000]";
    case "Reserved":
      return "bg-blue-600/10  border-blue-600 text-[#008000]";
    case "Available":
      return "bg-[#008000]/10  border-green-600 text-[#008000]";
    default:
      return " bg-gray-100 border-gray-400 text-gray-600";
  }
};
export const getDealColorBadge = (deal: string) => {
  switch (deal) {
    case "Accepted":
      return "bg-[#008000] border-[#008000] ";
    case "Requested":
      return " bg-[#C8AE04] border-yellow-600/10 text-[#C8AE04]";
    case "Cancelled":
      return "bg-red-600  border-red-600 ";
    case "Declined":
      return "bg-red-600  border-red-600 ";
    case "Claimed":
      return "bg-[#008000] border-[#008000] ";
    case "Available":
      return "bg-[#008000] border-[#008000] ";
    default:
      return " bg-gray-100 border-gray-400 text-gray-600";
  }
};


export const formatMessageTime = (timestamp: any) => {
  if (!timestamp) return "";
  const date = new Date(timestamp);

  if (isToday(date)) {
    return format(date, "HH:mm a");
  } else if (isYesterday(date)) {
    return `Yesterday ${format(date, "HH:mm a")}`;
  } else {
    return format(date, "MMM dd, HH:mm a");
  }
};

export const isPastDate = (date: string | Date) => {
  const today = new Date();
  const targetDate = new Date(date);

  // Remove time portion (so comparison is date-only)
  today.setHours(0, 0, 0, 0);
  targetDate.setHours(0, 0, 0, 0);

  // console.log(targetDate, today, "targetDate < today:", targetDate < today);

  return targetDate >= today;
};
