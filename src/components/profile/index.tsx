"use client";

import React, { useEffect, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import CustomInput from "@/commonUI/Input";
import CustomReactSelect from "@/commonUI/ReactSelect";
import CustomButton from "@/commonUI/Button";
import CustomText from "@/commonUI/Text";
import DocumentViewer from "@/commonUI/DocumentViewer";
import { getLsUser } from "@/services/localStorageService";
import { toastAlert } from "@/utils/helpers";
import api from "@/utils/api";
import { handleServerError } from "@/utils/helpers";
import PersonalInformation from "./PersonalInformation";
import KycDocuments from "./KycDocuments";

function Profile() {
  const user = getLsUser()?.user;
  const userType = user?.userType || "Organization";
  const isOrganization = userType === "Organization";
  const [userData, setUserData] = useState<any>(null);

  useEffect(() => {
    getUserData();
  }, []);

  const getUserData = async () => {
    try {
      const userResponse = await api.get(`/user/userByID/${user.id}`);
      const userData = userResponse.data.data;
      if (userData) {
        setUserData(userData);
      }
    } catch (error) {
      handleServerError(error);
    }
  };

  return (
    <div>
      {/* <div>
          {!userData?.KYCStatus ? null : (
        <>
          <div
            className={`p-4 rounded-lg border-l-4 my-6 ${
              userData?.KYCStatus === "Approved"
                ? "bg-green-50 border-green-500"
                : userData?.KYCStatus === "Rejected"
                ? "bg-red-50 border-red-500"
                : userData?.KYCStatus === "Needs Action"
                ? "bg-yellow-50 border-yellow-500"
                : userData?.KYCStatus === "Submitted"
                ? "bg-blue-50 border-blue-500"
                : userData?.KYCStatus === "Not Submitted"
                ? "bg-gray-100 border-gray-500"
                : null
            }`}
          >
            <div className="flex items-center gap-3 mb-2">
              <div
                className={`w-3 h-3 rounded-full ${
                  userData?.KYCStatus === "Approved"
                    ? "bg-green-500"
                    : userData?.KYCStatus === "Rejected"
                    ? "bg-red-500"
                    : userData?.KYCStatus === "Needs Action"
                    ? "bg-yellow-500"
                    : userData?.KYCStatus === "Submitted"
                    ? "bg-blue-500"
                    : userData?.KYCStatus === "Not Submitted"
                    ? "bg-gray-700"
                    : null
                }`}
              ></div>
              <CustomText
                className={`font-semibold text-lg ${
                  userData?.KYCStatus === "Approved"
                    ? "text-green-700"
                    : userData?.KYCStatus === "Rejected"
                    ? "text-red-700"
                    : userData?.KYCStatus === "Needs Action"
                    ? "text-yellow-700"
                    : userData?.KYCStatus === "Submitted"
                    ? "text-blue-700"
                    : userData?.KYCStatus === "Not Submitted"
                    ? "text-gray-700"
                    : null
                }`}
              >
                KYC Status: {userData?.KYCStatus}
              </CustomText>
            </div>

            <CustomText
              className={`text-sm ${
                userData?.KYCStatus === "Approved"
                  ? "text-green-600"
                  : userData?.KYCStatus === "Rejected"
                  ? "text-red-600"
                  : userData?.KYCStatus === "Needs Action"
                  ? "text-yellow-600"
                  : userData?.KYCStatus === "Submitted"
                  ? "text-blue-600"
                  : null
              }`}
            >
              {userData?.KYCStatus === "Approved" &&
                "✅ Congratulations! Your KYC has been approved. You now have full access to all platform features."}
              {userData?.KYCStatus === "Rejected" &&
                "❌ Your KYC has been rejected. Please review the reason below and resubmit the required documents."}
              {userData?.KYCStatus === "Needs Action" &&
                "⚠️ Action required on your KYC. Please check the reason below and update the necessary documents."}
              {userData?.KYCStatus === "Submitted" &&
                "⏳ Your KYC is under review. We'll notify you once the verification is complete."}
              {userData?.KYCStatus === "Not Submitted" &&
                "❌ Your KYC is Not submitted. Please upload the required documents."}
              {(userData?.KYCStatus === "Rejected" ||
                userData?.KYCStatus === "Needs Action") && (
                <CustomText
                  className={`text-sm  mt-2 ${
                    userData?.KYCStatus === "Rejected"
                      ? "text-red-600"
                      : userData?.KYCStatus === "Needs Action"
                      ? "text-yellow-600"
                      : null
                  }`}
                >
                  Reason: {userData?.reason}
                </CustomText>
              )}
            </CustomText>
          </div>{" "}
        </>
      )}
      </div> */}
      <div className="bg-white rounded-lg mt-3 lg:border lg:border-stroke-color p-4  lg:flex   lg:gap-8 justify-center">
        <PersonalInformation
          userData={userData}
          isOrganization={isOrganization}
        />
        {/* <KycDocuments
          userData={userData}
          isOrganization={isOrganization}
          getUserData={getUserData}
        /> */}
      </div>
    </div>
  );
}

export default Profile;
