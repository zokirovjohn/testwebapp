"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"

export default function InitDatabasePage() {
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState("")
  const [isSuccess, setIsSuccess] = useState(false)

  const handleInitialize = async () => {
    setLoading(true)
    setMessage("")
    setIsSuccess(false)

    try {
      const response = await fetch("/api/admin/init-db", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      })

      const data = await response.json()

      if (response.ok) {
        setMessage(data.message)
        setIsSuccess(true)
        setPassword("")
      } else {
        setMessage(data.error)
      }
    } catch (error) {
      setMessage("Xatolik yuz berdi")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50">
      <Card className="w-full max-w-md p-8">
        <h1 className="text-2xl font-bold mb-6 text-center">Database Yaratish</h1>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Admin Parol</label>
            <Input
              type="password"
              placeholder="Parolni kiriting"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              disabled={loading}
            />
          </div>

          <Button onClick={handleInitialize} disabled={loading || !password} className="w-full">
            {loading ? "Jarayonda..." : "Database Yaratish"}
          </Button>

          {message && (
            <div
              className={`p-4 rounded-lg text-center text-sm ${
                isSuccess ? "bg-green-50 text-green-700" : "bg-red-50 text-red-700"
              }`}
            >
              {message}
            </div>
          )}
        </div>

        <p className="text-xs text-gray-500 mt-6 text-center">Faqat birinchi marta ishlatiladi</p>
      </Card>
    </div>
  )
}
