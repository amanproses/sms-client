"use client";
import React, { useContext, useEffect, useState } from "react";
import { getActionPermission } from "@/utils/helpers";
import AuthContext from "@/context/auth/AuthContext";
import { usePathname } from 'next/navigation'

function WithAuth(Comp: any) {
  return function WrappedWithToast(props: any) {
    const { authState }: any = useContext(AuthContext);
    // const router = useRouter();
    const pathname = usePathname();

    const [permission, setpermission] = useState({});
    useEffect(() => {
      // if (!authState?.authenticated) {
      //   router.replace({pathname:"/Login"});
      // }
      
      const permOBJ = getActionPermission(pathname);
      
      // if (!permOBJ && !permOBJ?.length) {
        // router.push("/Login");
      // }

      setpermission(permOBJ);
    }, []);

    return <Comp {...{ ...props, permission: permission }} />;
  };
}

export default WithAuth;
