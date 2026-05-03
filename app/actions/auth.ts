"use server"

import { cookies } from "next/headers"

const AUTH_COOKIE_NAME = "portfolio-auth"

export async function login(
    password: string
): Promise<{ success: boolean; error?: string }> {
  const expectedPassword = process.env.PORTFOLIO_PASSWORD

  if (!expectedPassword) {
    return {
      success: false,
      error: "Server-Konfiguration fehlt: PORTFOLIO_PASSWORD ist nicht gesetzt.",
    }
  }

  if (password !== expectedPassword) {
    return {
      success: false,
      error: "Falsches Passwort. Bitte versuche es erneut.",
    }
  }

  const cookieStore = await cookies()

  cookieStore.set(AUTH_COOKIE_NAME, "authenticated", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
  })

  return { success: true }
}

export async function logout(): Promise<void> {
  const cookieStore = await cookies()
  cookieStore.delete(AUTH_COOKIE_NAME)
}

export async function checkAuth(): Promise<boolean> {
  const cookieStore = await cookies()
  const authCookie = cookieStore.get(AUTH_COOKIE_NAME)
  return authCookie?.value === "authenticated"
}