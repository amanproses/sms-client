
import axios, {
  AxiosError,
  AxiosInstance,
  AxiosRequestConfig,
  AxiosResponse
} from 'axios';

import { getLsUser } from '@/services/localStorageService';
import { NODE_API_URL } from './constants';
import { decryptQuery, remove_All_LS } from './helpers';
import { removeCookieToken } from '@/services/cookieStorageService';

const getMessageFromStatus = (status: number, msg: string | null) => {
  switch (status) {
    case 401:
      return msg || 'Invalid Login';
    case 409:
      return msg || 'Already Exist';
    case 500:
      return msg || 'Server Error 500';
    case 400:
      return msg || 'Server Error 400';
    default:
      return 'Something went wrong';
  }
};

const formatError = (err: any) => {
  let val: any = { msg: '', status: null, field: null };
  if (typeof err?.data == 'string') {
    val.msg = getMessageFromStatus(err?.status, err?.data);
    val.status = err.status;
  } else if (err?.data?.err?.errors) {
    //format sequelize error
    let e = err?.data?.err?.errors;
    val = [];
    for (let iterator of e) {
      val.push({
        msg: iterator.message,
        field: iterator.path,
        status: err.status,
      });
    }
  } else if (err?.data?.length) {
    //format ZOD error
    let e = err?.data?.[0]?.errors?.issues || [];
    const firstZodError = e?.[0];
    val = {
      msg: firstZodError?.message || 'Server Error',
      status: err?.status,
      field: firstZodError?.path,
    };
  } else if (err?.data?.required) {
    //format express validator error
    let e = err?.data?.required.errors;

    val = [];
    for (let iterator of e) {
      val.push({
        msg: iterator.msg,
        field: iterator.param,
        status: err.status,
      });
    }
  } else if (err?.data?.title) {
    //based on quantom api structure
    val.msg = err?.data?.title;
    val.status = err?.status;
  } else if (err?.data?.message) {
    //based on quantom api structure
    val.msg = err?.data?.message;
    val.status = err?.status;
  } else {
    val.msg = getMessageFromStatus(err?.status, null)
      ? getMessageFromStatus(err?.status, null)
      : err.data.msg;
    val.status = err?.status;
  }
  return val;
};

const fetchClient = () => {
  let defaultOptions: AxiosRequestConfig = {
    baseURL: NODE_API_URL,
    // baseURL: process.env.API_BASE_URL,
    headers: {
      // 'Content-Type': 'application/json',
      Accept: "application/json",
      "Content-Type": "application/json",
    },
  };
  let instance: AxiosInstance = axios.create(defaultOptions);
  instance.interceptors.request.use(async (config: any) => {
    try {
      const user = getLsUser();
      // console.log(user,"useruser")
      config.headers.Authorization = user?.token;
      if (config.data instanceof FormData) {
        // Let browser set the correct `Content-Type` with boundary
        delete config.headers["Content-Type"];
        // {
        //   headers: {
        //     "Content-Type": "multipart/form-data"
        //   }
        // }
      }
    } catch (error) {
      console.log('err', error);
    }
    return config;
  });

  instance.interceptors.response.use(
    (response: AxiosResponse) => {
      // Modify the response data here
      response.data.data = decryptQuery(response.data.data);
      // console.log("API Response: ", response.data.data);
      return response;
    },
    async (err: AxiosError) => {

      if (err?.response?.status === 401) {
        // console.log("hhhhhhhhhhhhhhhhhhhhhh")
        if(window.location.pathname !== "/login") window.location.href = "/login"
        // removeLS(TOKEN_PREFIX)
        remove_All_LS() //will clear all local storage
        removeCookieToken();
      }
      // console.log('api request err-------------------', {
      //   headers: err?.response?.headers,
      //   errData: err?.response?.data,
      //   endpoint: err?.response?.request?._url,
      //   code: err?.code,
      //   token: err?.config?.headers?.Authorization,
      //   statusCode: err?.response?.status,
      // });
      const errorLog = formatError(err?.response);
      return Promise.reject(errorLog);
    }
  );
  return instance;
};

export default fetchClient();
