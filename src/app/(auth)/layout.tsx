import { refresh, verify } from "@/api/auth";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export default async function AuthLayout({ children }: { children: React.ReactNode }) {
  const c = await cookies();

  if (!c.get("accessToken") && !c.get("refreshToken")) return children

  const verifyResponse = await verify(c.toString());
  if (verifyResponse.ok) {
    redirect("/dashboard");
  }

  const refreshResponse = await refresh(c.toString());
  if (refreshResponse.ok) {
    redirect("/dashboard");
  }

  return children;
}
