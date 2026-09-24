import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { cookieStorageKeys } from "./services/cookieStorageService";

const routes: any = {
  dashboard: "/",
  home: "/home",
  login: "/login",
  forgot: "/forgot-password",
  register: "/register",
  resetPassword: "/reset-password",
  otp: "/otp",
  profile: "/profile",
};

// This function can be marked `async` if using `await` inside
export async function middleware(req: NextRequest) {
  // console.log(">>> middleware running");

  let userCookie: any = req.cookies.get(cookieStorageKeys.USER_DATA)?.value;
  // console.log("**********loggedInUser**********", userCookie);

  let token = req.cookies.get(cookieStorageKeys.TOKEN)?.value;
  // console.log("**********token**********", token);

  const { pathname } = req.nextUrl;

  let loggedInUser: any = null;

  try {
    if (userCookie) loggedInUser = JSON.parse(userCookie);
  } catch (err) {
    console.error("❌ Invalid USER_DATA cookie format");
  }

  if (token) {
    // If logged in and trying to access auth pages or the landing/home page, redirect to dashboard
    if (
      pathname.startsWith(routes.login) ||
      pathname.startsWith(routes.forgot) ||
      pathname.startsWith(routes.register) ||
      pathname.startsWith(routes.resetPassword) ||
      pathname.startsWith(routes.otp) ||
      pathname.startsWith(routes.home)
    ) {
      return NextResponse.redirect(new URL(routes.dashboard, req.url));
    }

    return NextResponse.next(); // Allow normal request
  }

  // If NOT logged in and trying to access anything other than public/auth routes, redirect to home
  if (
    !(
      pathname.startsWith(routes.login) ||
      pathname.startsWith(routes.forgot) ||
      pathname.startsWith(routes.register) ||
      pathname.startsWith(routes.resetPassword) ||
      pathname.startsWith(routes.otp) ||
      pathname.startsWith(routes.home)
    )
  ) {
    return NextResponse.redirect(new URL(routes.home, req.url));
  }

  return NextResponse.next();
}

export const config = {
  // matcher: "/((?!api|static|.*\\..*|_next).*)",
  matcher: ["/((?!api|_next|.*\\..*).*)"], // match all non-static, non-API routes
};
