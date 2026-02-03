import { LoginCredentials } from "@/types/auth";

export async function login(params: LoginCredentials) {
  return await fetch(`${process.env.NEXT_PUBLIC_API_URL}/auth/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    credentials: "include",
    body: JSON.stringify(params),
  })
}

export async function verify(cookie: string) {
  return await fetch(`${process.env.NEXT_PUBLIC_API_URL}/auth/verify`, {
    method: "POST",
    headers: { Cookie: cookie },
    cache: "no-store",
  })
}

export async function refresh(cookie: string) {
  return await fetch(`${process.env.NEXT_PUBLIC_API_URL}/auth/refresh`, {
    method: "POST",
    headers: { Cookie: cookie },
    cache: "no-store",
  })
}
