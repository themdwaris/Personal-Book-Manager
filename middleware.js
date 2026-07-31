import { NextResponse } from "next/server";

const COOKIE_NAME = process.env.COOKIE_NAME || "bm_token";

// Note: Middleware sirf cookie ki presence check karta hai (Edge runtime me
// jsonwebtoken use nahi ho sakta). Actual signature verification har protected
// API route ke andar (Node runtime) hoti hai — isliye asli security wahi se aati hai.
export function middleware(req) {
  const token = req.cookies.get(COOKIE_NAME)?.value;
  const { pathname } = req.nextUrl;

  const isAuthPage = pathname === "/login" || pathname === "/signup";
  const isProtected = pathname.startsWith("/dashboard");

  if (isProtected && !token) {
    const url = req.nextUrl.clone();
    url.pathname = "/login";
    return NextResponse.redirect(url);
  }

  if (isAuthPage && token) {
    const url = req.nextUrl.clone();
    url.pathname = "/dashboard";
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*", "/login", "/signup"],
};
