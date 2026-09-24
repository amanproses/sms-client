// "use client";

// import { usePathname } from "next/navigation";
// import { useMemo, useEffect, useState } from "react";
// import { getFlatMenuByUserType } from "@/utils/menuConfig";
// import { getLsUser } from "@/services/localStorageService";
// // import { BreadcrumbItem } from "@/components/moduleUi/breadcrumb";

// export const useBreadcrumb = (customItems?: BreadcrumbItem[]) => {
//   const pathname = usePathname();
//   const [isClient, setIsClient] = useState(false);
//   const [userType, setUserType] = useState("superadmin");

//   useEffect(() => {
//     setIsClient(true);
//     const user = getLsUser()?.user;
//     setUserType(user?.userType || "superadmin");
//   }, []);

//   const breadcrumbItems = useMemo(() => {
//     if (customItems) {
//       return customItems;
//     }

//     // Return empty array during SSR to prevent hydration mismatch
//     if (!isClient) {
//       return [];
//     }

//     const items: BreadcrumbItem[] = [];
//     const flatMenu = getFlatMenuByUserType(userType);

//     // Add home item
//     const homeHref = userType === "tenant" ? "/tenant/dashboard" : "/";
//     items.push({
//       label: "Home",
//       href: homeHref,
//       isActive: pathname === homeHref,
//     });

//     // Handle special cases for nested routes
//     const pathSegments = pathname.split("/").filter(Boolean);
    
//     // Remove 'tenant' from segments for processing
//     if (pathSegments[0] === "tenant") {
//       pathSegments.shift();
//     }

//     // Build breadcrumb hierarchy
//     let currentPath = userType === "tenant" ? "/tenant" : "";
    
//     pathSegments.forEach((segment, index) => {
//       currentPath += `/${segment}`;
      
//       // Find menu item for this path
//       const menuItem = flatMenu.find((item) => item.link === currentPath);
      
//       if (menuItem && !items.some(item => item.href === currentPath)) {
//         items.push({
//           label: menuItem.title,
//           href: currentPath,
//           isActive: index === pathSegments.length - 1,
//         });
//       } else if (index === pathSegments.length - 1) {
//         // For the last segment, create a breadcrumb even if not in menu
//         const label = segment
//           .split("-")
//           .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
//           .join(" ");

//         items.push({
//           label,
//           href: currentPath,
//           isActive: true,
//         });
//       }
//     });

//     return items;
//   }, [pathname, userType, customItems, isClient]);

//   const setBreadcrumb = (items: BreadcrumbItem[]) => {
//     // This could be extended to work with a context if needed
//     return items;
//   };

//   return {
//     breadcrumbItems,
//     setBreadcrumb,
//     currentPath: pathname,
//     userType,
//   };
// };

// export default useBreadcrumb;
