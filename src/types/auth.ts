export type AccessTokenResponse = {
  access_token: string
}

export type LoginCredentials = {
  email: string
  password: string
}

export type User = {
  id: string
  email: string
  first_name?: string | null
  last_name?: string | null
  avatar?: string | null
}

export type ApiErrorShape = {
  status?: number
  message: string
  data?: unknown
}
