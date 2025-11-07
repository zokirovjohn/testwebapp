"use client"

import { useTelegram } from "@/lib/telegram-context"
import { Card } from "@/components/ui/card"
import Link from "next/link"

export default function AdminPage() {
  const { user, loading } = useTelegram()

  if (loading) return <div className="p-4">Yuklanmoqda...</div>
  if (!user) return <div className="p-4">Foydalanuvchi topilmadi</div>
  if (!user.isAdmin) return <div className="p-4">Admin panelga kirish uchun ruxsat yo'q</div>

  return (
    <main className="min-h-screen bg-background">
      <div className="container max-w-2xl mx-auto p-4">
        <h1 className="text-3xl font-bold mb-6">Admin Paneli</h1>

        <div className="grid grid-cols-1 gap-4">
          <Link href="/admin/surveys/create">
            <Card className="p-6 cursor-pointer hover:bg-primary/5 transition-colors">
              <div className="text-4xl mb-3">📋</div>
              <h3 className="font-bold text-lg">So'rovnoma Yaratish</h3>
              <p className="text-sm text-muted-foreground">Yangi so'rovnoma qo'shish</p>
            </Card>
          </Link>

          <Link href="/admin/events/create">
            <Card className="p-6 cursor-pointer hover:bg-primary/5 transition-colors">
              <div className="text-4xl mb-3">🎪</div>
              <h3 className="font-bold text-lg">Tadbir Yaratish</h3>
              <p className="text-sm text-muted-foreground">Yangi tadbir qo'shish</p>
            </Card>
          </Link>

          <Link href="/admin/competitions/create">
            <Card className="p-6 cursor-pointer hover:bg-primary/5 transition-colors">
              <div className="text-4xl mb-3">🏆</div>
              <h3 className="font-bold text-lg">Musobaqa Yaratish</h3>
              <p className="text-sm text-muted-foreground">Yangi musobaqa qo'shish</p>
            </Card>
          </Link>
        </div>
      </div>
    </main>
  )
}
