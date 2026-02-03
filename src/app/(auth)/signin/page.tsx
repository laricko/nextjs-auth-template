"use client"

import { login } from "@/api/auth"
import LoginForm from "@/components/login-form"
import { useRouter } from "next/navigation"
import { useState } from "react"

export default function SignIn() {
  const router = useRouter()

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState<string | null>(null)

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)

    const response = await login({ email, password })
    if (!response.ok) {
      const data = await response.json()
      setError(data?.detail ?? "Login failed")
      return
    }

    router.replace("/dashboard")
  }

  return (
    <div className="flex min-h-svh w-full items-center justify-center p-6 md:p-10">
      <div className="w-full max-w-sm">
        <LoginForm
          setEmail={setEmail}
          setPassword={setPassword}
          onSubmit={onSubmit}
        />
        {error && (
          <p className="mt-4 text-sm text-red-600 text-center">
            {error}
          </p>
        )}
      </div>
    </div>
  )
}
