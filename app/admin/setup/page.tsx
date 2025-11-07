"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export default function AdminSetupPage() {
  const [telegramId, setTelegramId] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState("")

  const handleSetup = async () => {
    if (!telegramId || !password) {
      setMessage("Barcha maydonlarni to'ldiring")
      return
    }

    setLoading(true)
    try {
      const response = await fetch("/api/admin/setup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          adminTelegramId: Number(telegramId),
          password,
        }),
      })

      const data = await response.json()
      if (response.ok) {
        setMessage("Admin muvaffaqiyatli yaratildi!")
        setTelegramId("")
        setPassword("")
      } else {
        setMessage("Xato: " + (data.error || "Noma'lum xato"))
      }
    } catch (error) {
      setMessage("Serverga ulanishda xato")
      console.error("[v0] Setup error:", error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="min-h-screen bg-background flex items-center justify-center p-4">
      <Card className="w-full max-w-md p-6">
        <h1 className="text-2xl font-bold mb-6">Admin Sozlash</h1>

        <div className="space-y-4">
          <div>
            <label className="text-sm font-medium">Telegram ID</label>
            <input
              type="number"
              value={telegramId}
              onChange={(e) => setTelegramId(e.target.value)}
              placeholder="Sizning Telegram ID'ingiz"
              className="w-full mt-2 px-3 py-2 border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          <div>
            <label className="text-sm font-medium">Parol</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Setup paroli"
              className="w-full mt-2 px-3 py-2 border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          <Button onClick={handleSetup} disabled={loading} className="w-full">
            {loading ? "Sozlanmoqda..." : "Admin Qilish"}
          </Button>

          {message && <div className="p-3 bg-primary/10 text-primary rounded text-sm">{message}</div>}
        </div>
      </Card>
    </main>
  )
}
