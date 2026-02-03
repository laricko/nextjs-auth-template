import { verify } from "@/api/auth";
import Header from "@/components/header";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export default async function ProtectedLayout({ children }: { children: React.ReactNode }) {
  const c = await cookies();

  const verifyResponse = await verify(c.toString());

  if (verifyResponse.ok) return (
    <>
      <Header
        title="User's organization"
        nav={[
          { label: "Dashboard", href: "/dashboard" },
          { label: "Account", href: "/account" },
        ]}
      />
      {children}
    </>
  );

  redirect("/auth/refresh");
}
