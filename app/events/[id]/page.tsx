"use client"

import { useEffect, useState } from "react"
import { useTelegram } from "@/lib/telegram-context"
import { useParams, useRouter } from "next/navigation"
import type { Event } from "@/lib/types"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export default function EventDetailPage() {
  const { user, loading } = useTelegram()
  const params = useParams()
  const router = useRouter()
  const [event, setEvent] = useState<Event | null>(null)
  const [loadingEvent, setLoadingEvent] = useState(true)
  const [joining, setJoining] = useState(false)
  const [joined, setJoined] = useState(false)

  const eventId = params.id as string

  useEffect(() => {
    if (!eventId) return

    async function fetchEvent() {
      try {
        const response = await fetch(`/api/events?id=${eventId}`)
        const data = await response.json()
        if (data.success && data.events.length > 0) {
          const eventData = data.events[0]
          setEvent(eventData)
          setJoined(eventData.participants.some((p: any) => p.telegramId === user?.telegramId))
        }
      } catch (error) {
        console.error("Fetch event error:", error)
      } finally {
        setLoadingEvent(false)
      }
    }

    fetchEvent()
  }, [eventId, user?.telegramId])

  const handleJoin = async () => {
    if (!event || !user) return

    setJoining(true)
    try {
      const response = await fetch(`/api/events/${eventId}/join`, {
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
      console.error("Join event error:", error)
    } finally {
      setJoining(false)
    }
  }

  if (loading || loadingEvent) return <div className="p-4">Yuklanmoqda...</div>
  if (!user || !event) return <div className="p-4">Tadbir topilmadi</div>

  return (
    <main className="min-h-screen bg-background">
      <div className="container max-w-2xl mx-auto p-4">
        <h1 className="text-2xl font-bold mb-4">{event.title}</h1>

        <Card className="p-6 mb-6">
          <p className="text-muted-foreground mb-4">{event.description}</p>

          <div className="space-y-3 mb-6">
            <p className="flex items-center gap-2">
              <span className="text-lg">📅</span>
              {new Date(event.date).toLocaleDateString("uz-UZ", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </p>
            <p className="flex items-center gap-2">
              <span className="text-lg">📍</span>
              {event.location}
            </p>
            <p className="flex items-center gap-2">
              <span className="text-lg">👥</span>
              {event.participants.length} kishi qatnashmoqda
            </p>
          </div>

          {!joined ? (
            <Button onClick={handleJoin} disabled={joining} className="w-full" size="lg">
              {joining ? "Qo'shilmoqda..." : "Tadbir uchun Ro'yxatga Olish"}
            </Button>
          ) : (
            <div className="w-full py-2 px-4 bg-primary/10 text-primary rounded-lg text-center font-semibold">
              Siz bu tadbir uchun ro'yxatdan o'ttingiz
            </div>
          )}
        </Card>
      </div>
    </main>
  )
}
