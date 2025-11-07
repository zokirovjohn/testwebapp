"use client"

import Link from "next/link"
import { useTelegram } from "@/lib/telegram-context"
import { usePathname } from "next/navigation"

export function Navbar() {
  const { user, loading } = useTelegram()
  const pathname = usePathname()

  if (loading || !user) return null

  const isActive = (path: string) => pathname === path

  return (
    <nav className="sticky bottom-0 left-0 right-0 bg-card border-t border-border">
      <div className="flex items-center justify-around p-2">
        <Link
          href="/"
          className={`flex flex-col items-center py-2 px-4 rounded transition-colors ${
            isActive("/") ? "text-primary" : "text-muted-foreground"
          }`}
        >
          <span className="text-2xl mb-1">🏠</span>
          <span className="text-xs">Bosh</span>
        </Link>

        <Link
          href="/profile"
          className={`flex flex-col items-center py-2 px-4 rounded transition-colors ${
            isActive("/profile") ? "text-primary" : "text-muted-foreground"
          }`}
        >
          <span className="text-2xl mb-1">👤</span>
          <span className="text-xs">Profil</span>
        </Link>

        <Link
          href="/surveys"
          className={`flex flex-col items-center py-2 px-4 rounded transition-colors ${
            isActive("/surveys") ? "text-primary" : "text-muted-foreground"
          }`}
        >
          <span className="text-2xl mb-1">📋</span>
          <span className="text-xs">So'rov</span>
        </Link>

        <Link
          href="/events"
          className={`flex flex-col items-center py-2 px-4 rounded transition-colors ${
            isActive("/events") ? "text-primary" : "text-muted-foreground"
          }`}
        >
          <span className="text-2xl mb-1">🎪</span>
          <span className="text-xs">Tadbir</span>
        </Link>

        <Link
          href="/competitions"
          className={`flex flex-col items-center py-2 px-4 rounded transition-colors ${
            isActive("/competitions") ? "text-primary" : "text-muted-foreground"
          }`}
        >
          <span className="text-2xl mb-1">🏆</span>
          <span className="text-xs">Musobaqa</span>
        </Link>

        {user.isAdmin && (
          <Link
            href="/admin"
            className={`flex flex-col items-center py-2 px-4 rounded transition-colors ${
              isActive("/admin") ? "text-primary" : "text-muted-foreground"
            }`}
          >
            <span className="text-2xl mb-1">⚙️</span>
            <span className="text-xs">Admin</span>
          </Link>
        )}
      </div>
    </nav>
  )
}
