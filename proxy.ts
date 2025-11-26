import { NextResponse } from "next/server";
import { extractRoleFromToken } from "./utils/extract-role-from-token";

export function proxy(req: Request) {
  const token = req.headers.get("cookie")?.match(/auth_token=([^;]+)/)?.[1];
  if (!token) {
    return NextResponse.redirect(new URL("/", req.url));
  }
  const role = extractRoleFromToken(token);
  if (role !== "admin") {
    return NextResponse.redirect(new URL("/", req.url));
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*"], // protected routes
};
