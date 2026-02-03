import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const url = new URL(req.url);
  const c = await cookies();

  const backendResp = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/auth/logout`, {
    method: "POST",
    headers: { Cookie: c.toString() },
    cache: "no-store",
  });

  const backendCookies = backendResp.headers.get("set-cookie");
  const nextResp = NextResponse.redirect(new URL("/signin", url.origin));
  nextResp.headers.set("set-cookie", backendCookies || "");
  return nextResp;
}
