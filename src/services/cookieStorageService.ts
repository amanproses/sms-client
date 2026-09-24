import Cookies from "js-cookie";
export const cookieStorageKeys = {
  TOKEN: "THE_RINGS_TOKEN",
  USER_DATA: "THE_RINGS_USER_DATA",
};

export const storeCookieData = (key: string, value: any) => {
  const jsonValue = JSON.stringify(value);
  Cookies.set(key, jsonValue);
};

export const getCookieData = (key: string) => {
  const jsonValue = Cookies.get(key);
  return jsonValue != null ? JSON.parse(jsonValue) : null;
};

export const removeCookieData = (key: string) => {
  Cookies.remove(key);
};

export const getCookieToken = () => {
  return getCookieData(cookieStorageKeys.TOKEN);
};

export const setCookieToken = (data: any) => {
  storeCookieData(cookieStorageKeys.TOKEN, data.token);
  storeCookieData(cookieStorageKeys.USER_DATA, data.user);
};

export const removeCookieToken = () => {
  removeCookieData(cookieStorageKeys.TOKEN);
  removeCookieData(cookieStorageKeys.USER_DATA);
};
