import { verify } from "@/api/auth";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { NextResponse } from "next/server";

export async function GET(req: Request) {
  const url = new URL(req.url);
  const c = await cookies()

  const verifyResponse = await verify(c.toString());

  if (verifyResponse.ok) return NextResponse.redirect(new URL("/dashboard", url.origin));

  redirect("/auth/refresh");
}
