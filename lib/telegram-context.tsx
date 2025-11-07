"use client"

import type React from "react"
import { createContext, useContext, useEffect, useState } from "react"
import type { User } from "./types"

interface TelegramUser {
  id: number
  first_name: string
  last_name?: string
  username?: string
  photo_url?: string
  is_bot?: boolean
}

interface WebApp {
  ready: () => void
  expand: () => void
  close: () => void
  initData: string
  initDataUnsafe: {
    user: TelegramUser
    auth_date: number
    hash: string
  }
  showPopup: (params: any) => void
}

interface TelegramContextType {
  webApp: WebApp | null
  user: User | null
  loading: boolean
  updateUser: (user: Partial<User>) => Promise<void>
  logout: () => void
}

const TelegramContext = createContext<TelegramContextType | undefined>(undefined)

export function TelegramProvider({
  children,
}: {
  children: React.ReactNode
}) {
  const [webApp, setWebApp] = useState<WebApp | null>(null)
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const script = document.createElement("script")
    script.src = "https://telegram.org/js/telegram-web-app.js"
    script.async = true
    document.body.appendChild(script)

    script.onload = async () => {
      const tg = (window as any).Telegram.WebApp
      tg.ready()
      tg.expand()
      setWebApp(tg)

      if (tg.initDataUnsafe?.user) {
        const telegramUser = tg.initDataUnsafe.user

        try {
          const response = await fetch("/api/auth/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              telegramId: telegramUser.id,
              firstName: telegramUser.first_name,
              lastName: telegramUser.last_name || "",
              username: telegramUser.username,
              photoUrl: telegramUser.photo_url,
            }),
          })

          const data = await response.json()
          if (data.success) {
            setUser(data.user)
          }
        } catch (error) {
          console.error("[v0] Login error:", error)
        } finally {
          setLoading(false)
        }
      } else {
        setLoading(false)
      }
    }

    script.onerror = () => {
      console.error("[v0] Telegram Web App script failed to load")
      setLoading(false)
    }

    return () => {
      if (document.body.contains(script)) {
        document.body.removeChild(script)
      }
    }
  }, [])

  const updateUser = async (updates: Partial<User>) => {
    if (!user) return

    try {
      const response = await fetch("/api/users/profile", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          telegramId: user.telegramId,
          ...updates,
        }),
      })

      const data = await response.json()
      if (data.success) {
        setUser(data.user)
      }
    } catch (error) {
      console.error("[v0] Update profile error:", error)
    }
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem("telegramUser")
  }

  return (
    <TelegramContext.Provider value={{ webApp, user, loading, updateUser, logout }}>
      {children}
    </TelegramContext.Provider>
  )
}

export function useTelegram() {
  const context = useContext(TelegramContext)
  if (!context) {
    throw new Error("useTelegram must be used within TelegramProvider")
  }
  return context
}
