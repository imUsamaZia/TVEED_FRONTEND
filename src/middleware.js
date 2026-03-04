import { NextResponse } from "next/server";

export function middleware(request) {
  const path = request.nextUrl.pathname;
  const publicPaths = ["/login", "/sign-up"];
  const isPublicPath = publicPaths.includes(path);

  // Safely access the token value
  const token = request.cookies.get("TeevdData")?.value || "";

  // If user is logged in and tries to access public paths, redirect to the homepage
  if (isPublicPath && token) {
    return NextResponse.redirect(new URL("/", request.nextUrl));
  }

  // If user is not logged in and tries to access private paths, redirect to login
  if (!isPublicPath && !token) {
    return NextResponse.redirect(new URL("/login", request.nextUrl));
  }

  // Allow the request to proceed for other cases
  return NextResponse.next();
}

export const config = {
  matcher: [
    "/",
    "/login",
    "/sign-up",
    "/complete-registration",
    "/campaign",
    "/pricing",
    "/dashboard",

  ], // Apply middleware to all paths
};
