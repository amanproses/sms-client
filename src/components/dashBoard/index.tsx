"use client";

import { usePageTitle } from "@/context/pageTitleContext";
import { useEffect, useState } from "react";
import UserDashboard from "./user-dashboard/UserDashboard";
import AdminDashboard from "./admin-dashboard/AdminDashboard";
import { getLsUser } from "@/services/localStorageService";
import { ROLE } from "@/utils/constants";
import CustomLoading from "@/commonUI/Loading";

function Dashboard() {
  const { setTitle } = usePageTitle();
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTitle("Dashboard");
    const userData = getLsUser()?.user;
    setUser(userData);
    setLoading(false);
  }, [setTitle]);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <CustomLoading/>
      </div>
    );
  }

  return (
    <div className="py-6 min-h-screen">
      {/* {user?.roleId === ROLE.SUPER_ADMIN || user?.roleId === ROLE.ADMIN ? (
        <AdminDashboard />
      ) : (
        <UserDashboard />
      )} */}
      <AdminDashboard />
      {/* <UserDashboard /> */}
    </div>
  );
}

export default Dashboard;
