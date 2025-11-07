"use client"

import { useEffect, useState } from "react"
import { useTelegram } from "@/lib/telegram-context"
import { useParams } from "next/navigation"
import type { Competition } from "@/lib/types"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export default function CompetitionDetailPage() {
  const { user, loading } = useTelegram()
  const params = useParams()
  const [competition, setCompetition] = useState<Competition | null>(null)
  const [loadingComp, setLoadingComp] = useState(true)
  const [joining, setJoining] = useState(false)
  const [joined, setJoined] = useState(false)

  const competitionId = params.id as string

  useEffect(() => {
    if (!competitionId) return

    async function fetchCompetition() {
      try {
        const response = await fetch(`/api/competitions?id=${competitionId}`)
        const data = await response.json()
        if (data.success && data.competitions.length > 0) {
          const compData = data.competitions[0]
          setCompetition(compData)
          setJoined(compData.participants.some((p: any) => p.telegramId === user?.telegramId))
        }
      } catch (error) {
        console.error("Fetch competition error:", error)
      } finally {
        setLoadingComp(false)
      }
    }

    fetchCompetition()
  }, [competitionId, user?.telegramId])

  const handleJoin = async () => {
    if (!competition || !user) return

    setJoining(true)
    try {
      const response = await fetch(`/api/competitions/${competitionId}/join`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          telegramId: user.telegramId,
          userId: user._id,
        }),
      })

      if (response.ok) {
        setJoined(true)
      }
    } catch (error) {
      console.error("Join competition error:", error)
    } finally {
      setJoining(false)
    }
  }

  if (loading || loadingComp) return <div className="p-4">Yuklanmoqda...</div>
  if (!user || !competition) return <div className="p-4">Musobaqa topilmadi</div>

  const now = new Date()
  const isOngoing = now >= competition.startDate && now <= competition.endDate

  return (
    <main className="min-h-screen bg-background">
      <div className="container max-w-2xl mx-auto p-4">
        <h1 className="text-2xl font-bold mb-4">{competition.title}</h1>

        <Card className="p-6 mb-6">
          <p className="text-muted-foreground mb-4">{competition.description}</p>

          <div className="space-y-3 mb-6 pb-6 border-b">
            <p className="flex items-center gap-2">
              <span className="text-lg">🏆</span>
              Mukofot: <strong>{competition.prize}</strong>
            </p>
            <p className="flex items-center gap-2">
              <span className="text-lg">📅</span>
              {new Date(competition.startDate).toLocaleDateString("uz-UZ")} -{" "}
              {new Date(competition.endDate).toLocaleDateString("uz-UZ")}
            </p>
            <p className="flex items-center gap-2">
              <span className="text-lg">👥</span>
              {competition.participants.length} ishtirokchi
            </p>
          </div>

          <h3 className="font-semibold mb-3">Qoidalar:</h3>
          <p className="text-sm text-muted-foreground whitespace-pre-wrap mb-6">{competition.rules}</p>

          {!joined && isOngoing ? (
            <Button onClick={handleJoin} disabled={joining} className="w-full" size="lg">
              {joining ? "Qo'shilmoqda..." : "Musobaqaga Qo'shilish"}
            </Button>
          ) : joined ? (
            <div className="w-full py-2 px-4 bg-primary/10 text-primary rounded-lg text-center font-semibold">
              Siz bu musobaqada qatnashyapsiz
            </div>
          ) : !isOngoing ? (
            <div className="w-full py-2 px-4 bg-muted text-muted-foreground rounded-lg text-center font-semibold">
              Musobaqa ro'yxatdan o'tish davri tugadi
            </div>
          ) : null}
        </Card>
      </div>
    </main>
  )
}
