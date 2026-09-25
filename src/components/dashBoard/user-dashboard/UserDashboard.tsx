"use client";

import React from "react";
import RecentRequestsTable from "./components/RecentReceivedRequestTable";
import UserStatisticsCards from "./components/UserStatisticsCards";
import { publicPathName } from "@/utils/constants";
import CustomText from "@/commonUI/Text";
import CustomButton from "@/commonUI/Button";
import { getLsUser } from "@/services/localStorageService";
import RecentReceivedRequestTable from "./components/RecentReceivedRequestTable";
import RecentSentRequestTable from "./components/RecentSentRequestTable";
import RecentMessages from "./components/RecentMessages";
import BrowseItem from "./components/BrowseItem";
import { getActionPermission } from "@/utils/helpers";
import { useRouter } from "next/navigation";
function UserDashboard() {
const router = useRouter()

  let user: any = getLsUser()?.user;

  const sentReqPermObj = getActionPermission('/requests/request-sent');
  const receivedReqPermObj = getActionPermission('/requests/request-received');

  //   const sentReqPermObj = null
  // const receivedReqPermObj= null;


  return (
    <>
      <div>
        <div
          className={`rounded-2xl text-2xl font-bold mx-5 md:mx-0 border border-gray-200 bg-cover bg-no-repeat bg-right sm:bg-center bg-[url(${publicPathName}/bannerbg.png)]`}
          style={{
            backgroundImage: `url(${publicPathName}/bannerbg.png)`,
          }}
        >
          <div className="px-5 py-4 flex justify-between items-center">
            <div className="sm:flex gap-5 items-center">
              <CustomText>Welcome, {user?.name}!</CustomText>
              <img
                src={`${publicPathName}/dash1.png`}
                alt="logo"
                width={60}
                height={60}
              />
            </div>
            <div className="flex justify-end">
              <CustomButton onClick={()=> router.push('/profile')}>View Profile</CustomButton>
            </div>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-4 gap-6 mt-6 items-stretch mx-5 md:mx-0">
        <div className="flex flex-col gap-6 h-full sm:col-span-12 md:col-span-1">
          {/* Statistics Cards */}
          <UserStatisticsCards />
        </div>

        <div className="sm:col-span-12 lg:col-span-3 flex flex-col gap-6 h-full">
          <div>
            <RecentReceivedRequestTable receivedReqPermObj={receivedReqPermObj} />
          </div>
          <div>
            <RecentSentRequestTable sentReqPermObj={sentReqPermObj} />
            {/* <Statistics /> */}
          </div>
        </div>
      </div>
      <div className="mt-6 mx-5 md:mx-0">
        <RecentMessages />
      </div>
      <div className="mt-6 mx-5 md:mx-0">
        <BrowseItem />
      </div>
    </>
  );
}

export default UserDashboard;
