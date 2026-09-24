//@ts-nocheck
let configData = {
  development: {
    ApiUrl: "http://localhost:9062",
    adminURL: "http://localhost:4200",
    baseUrl: "",
    publicBasePath: "",
    websiteUrl: "http://localhost:3000",
  },
  staging: {
    ApiUrl: "https://prosesringsexchange.prosesenv.com:9062",
    adminURL: "https://prosesringsexchange.prosesenv.com/",
    baseUrl: "https://prosesringsexchange.prosesenv.com:9062",
    publicBasePath: "",
    websiteUrl: "https://prosesringsexchange.prosesenv.com/",
  },
  //   staging: {
  //   ApiUrl: "https://ringsexchange.prosesenv.com:9063",
  //   adminURL: "https://ringsexchange.prosesenv.com/",
  //   baseUrl: "https://ringsexchange.prosesenv.com:9063",
  //   publicBasePath: "",
  //   websiteUrl: "https://ringsexchange.prosesenv.com/",
  // },
  production: {
    ApiUrl: "https://api.ringsexchange.com",
    adminURL: "https://ringsexchange.com/",
    baseUrl: "https://api.ringsexchange.com",
    publicBasePath: "",
    websiteUrl: "http://ringsexchange.com/",
  },
};

export default function (env: string): {
  ApiUrl: string;
  adminURL: string;
  baseUrl: string;
  publicBasePath: string;
  websiteUrl: string;
} {
  return configData[env];
}
