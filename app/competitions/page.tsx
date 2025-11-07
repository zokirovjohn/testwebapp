"use client"

import { useEffect, useState } from "react"
import { useTelegram } from "@/lib/telegram-context"
import type { Competition } from "@/lib/types"
import { Card } from "@/components/ui/card"
import Link from "next/link"

export default function CompetitionsPage() {
  const { user, loading } = useTelegram()
  const [competitions, setCompetitions] = useState<Competition[]>([])
  const [loadingComps, setLoadingComps] = useState(true)

  useEffect(() => {
    async function fetchCompetitions() {
      try {
        const response = await fetch("/api/competitions")
        const data = await response.json()
        if (data.success) {
          setCompetitions(data.competitions)
        }
      } catch (error) {
        console.error("Fetch competitions error:", error)
      } finally {
        setLoadingComps(false)
      }
    }

    fetchCompetitions()
  }, [])

  if (loading || loadingComps) return <div className="p-4">Yuklanmoqda...</div>
  if (!user) return <div className="p-4">Foydalanuvchi topilmadi</div>

  return (
    <main className="min-h-screen bg-background">
      <div className="container max-w-2xl mx-auto p-4">
        <h1 className="text-3xl font-bold mb-6">Musobaqalar</h1>

        {competitions.length === 0 ? (
          <Card className="p-8 text-center">
            <p className="text-muted-foreground">Musobaqa topilmadi</p>
          </Card>
        ) : (
          <div className="space-y-4">
            {competitions.map((comp) => {
              const now = new Date()
              const status = now < comp.startDate ? "Kelishmoqda" : now > comp.endDate ? "Tugadi" : "Orasdagi"

              return (
                <Link key={comp._id} href={`/competitions/${comp._id}`}>
                  <Card className="p-6 cursor-pointer hover:bg-primary/5 transition-colors">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-bold text-lg">{comp.title}</h3>
                      <span
                        className={`text-xs px-2 py-1 rounded ${
                          status === "Orasdagi"
                            ? "bg-green-100 text-green-700"
                            : status === "Kelishmoqda"
                              ? "bg-blue-100 text-blue-700"
                              : "bg-gray-100 text-gray-700"
                        }`}
                      >
                        {status}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground mb-3">{comp.description}</p>
                    <div className="flex justify-between text-xs">
                      <span>🏆 {comp.prize}</span>
                      <span>👥 {comp.participants.length} ishtirokchi</span>
                    </div>
                  </Card>
                </Link>
              )
            })}
          </div>
        )}
      </div>
    </main>
  )
}
