import { refresh } from "@/api/auth";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export async function GET(req: Request) {
  const url = new URL(req.url);
  const next = url.searchParams.get("next") || "/dashboard";
  const c = await cookies();

  const refreshResponse = await refresh(c.toString());

  if (!refreshResponse.ok) {
    const res = NextResponse.redirect(new URL("/signin", url.origin));
    res.cookies.delete("refreshToken");
    res.cookies.delete("accessToken");
    return res;
  }

  const backendCookies = refreshResponse.headers.get("set-cookie");
  const res = NextResponse.redirect(new URL(next, url.origin));
  res.headers.set("set-cookie", backendCookies || "");
  return res;
}
