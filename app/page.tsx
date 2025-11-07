"use client"

import { useTelegram } from "@/lib/telegram-context"
import { Card } from "@/components/ui/card"
import Link from "next/link"

export default function Home() {
  const { user, loading } = useTelegram()

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Yuklanmoqda...</p>
        </div>
      </div>
    )
  }

  if (!user) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Xush kelibsiz!</h1>
          <p className="text-muted-foreground">Telegram orqali kirish uchun bot dan boshlang.</p>
        </div>
      </div>
    )
  }

  return (
    <main className="min-h-screen bg-background">
      <div className="container max-w-2xl mx-auto p-4">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Salom, {user.firstName}!</h1>
          <p className="text-muted-foreground">Universitetning rasmiy web applicationiga xush kelibsiz</p>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-8">
          <Link href="/surveys">
            <Card className="p-6 text-center cursor-pointer hover:bg-primary/5 transition-colors h-full">
              <div className="text-4xl mb-2">📋</div>
              <p className="font-semibold text-sm">So'rovnomalar</p>
              <p className="text-xs text-muted-foreground">Qatnashish uchun</p>
            </Card>
          </Link>

          <Link href="/events">
            <Card className="p-6 text-center cursor-pointer hover:bg-primary/5 transition-colors h-full">
              <div className="text-4xl mb-2">🎪</div>
              <p className="font-semibold text-sm">Tadbir</p>
              <p className="text-xs text-muted-foreground">Joyida qatnasham</p>
            </Card>
          </Link>

          <Link href="/competitions">
            <Card className="p-6 text-center cursor-pointer hover:bg-primary/5 transition-colors h-full">
              <div className="text-4xl mb-2">🏆</div>
              <p className="font-semibold text-sm">Musobaqa</p>
              <p className="text-xs text-muted-foreground">Priz qozonish</p>
            </Card>
          </Link>

          <Link href="/profile">
            <Card className="p-6 text-center cursor-pointer hover:bg-primary/5 transition-colors h-full">
              <div className="text-4xl mb-2">👤</div>
              <p className="font-semibold text-sm">Profil</p>
              <p className="text-xs text-muted-foreground">Ma'lumotni tahrirlash</p>
            </Card>
          </Link>
        </div>

        <Card className="p-6 bg-primary/10">
          <h2 className="font-semibold mb-3">Sizning ma'lumotlaringiz:</h2>
          <div className="space-y-2 text-sm">
            <p>
              <span className="font-semibold">Ism:</span> {user.firstName} {user.lastName}
            </p>
            {user.phone && (
              <p>
                <span className="font-semibold">Tel:</span> {user.phone}
              </p>
            )}
            {user.room && (
              <p>
                <span className="font-semibold">Xona:</span> {user.room}
              </p>
            )}
            {user.email && (
              <p>
                <span className="font-semibold">Email:</span> {user.email}
              </p>
            )}
          </div>
        </Card>
      </div>
    </main>
  )
}
