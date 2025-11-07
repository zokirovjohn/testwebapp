"use client"

import { useState } from "react"
import { useTelegram } from "@/lib/telegram-context"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export default function ProfilePage() {
  const { user, loading, updateUser } = useTelegram()
  const [phone, setPhone] = useState(user?.phone || "")
  const [room, setRoom] = useState(user?.room || "")
  const [email, setEmail] = useState(user?.email || "")
  const [saving, setSaving] = useState(false)

  if (loading) return <div className="p-4">Yuklanmoqda...</div>
  if (!user) return <div className="p-4">Foydalanuvchi topilmadi</div>

  const handleSave = async () => {
    setSaving(true)
    try {
      await updateUser({ phone, room, email })
    } finally {
      setSaving(false)
    }
  }

  return (
    <main className="min-h-screen bg-background">
      <div className="container max-w-2xl mx-auto p-4">
        <h1 className="text-3xl font-bold mb-6">Mening Profil</h1>

        <Card className="p-6 mb-6">
          <div className="mb-6">
            <p className="text-sm text-muted-foreground mb-1">Ism</p>
            <p className="text-lg font-semibold">
              {user.firstName} {user.lastName}
            </p>
          </div>

          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium">Telefon raqami</label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+998 90 123 45 67"
                className="w-full mt-2 px-3 py-2 border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            <div>
              <label className="text-sm font-medium">Yotoqxona raqami</label>
              <input
                type="text"
                value={room}
                onChange={(e) => setRoom(e.target.value)}
                placeholder="Masalan: 305A"
                className="w-full mt-2 px-3 py-2 border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            <div>
              <label className="text-sm font-medium">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                className="w-full mt-2 px-3 py-2 border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            <Button onClick={handleSave} disabled={saving} className="w-full mt-6">
              {saving ? "Saqlanyapti..." : "Saqlash"}
            </Button>
          </div>
        </Card>
      </div>
    </main>
  )
}
