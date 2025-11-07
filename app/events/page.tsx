"use client"

import { useEffect, useState } from "react"
import { useTelegram } from "@/lib/telegram-context"
import type { Event } from "@/lib/types"
import { Card } from "@/components/ui/card"
import Link from "next/link"

export default function EventsPage() {
  const { user, loading } = useTelegram()
  const [events, setEvents] = useState<Event[]>([])
  const [loadingEvents, setLoadingEvents] = useState(true)

  useEffect(() => {
    async function fetchEvents() {
      try {
        const response = await fetch("/api/events")
        const data = await response.json()
        if (data.success) {
          setEvents(data.events)
        }
      } catch (error) {
        console.error("Fetch events error:", error)
      } finally {
        setLoadingEvents(false)
      }
    }

    fetchEvents()
  }, [])

  if (loading || loadingEvents) return <div className="p-4">Yuklanmoqda...</div>
  if (!user) return <div className="p-4">Foydalanuvchi topilmadi</div>

  return (
    <main className="min-h-screen bg-background">
      <div className="container max-w-2xl mx-auto p-4">
        <h1 className="text-3xl font-bold mb-6">Tadbir va Tadbirlar</h1>

        {events.length === 0 ? (
          <Card className="p-8 text-center">
            <p className="text-muted-foreground">Tadbir topilmadi</p>
          </Card>
        ) : (
          <div className="space-y-4">
            {events.map((event) => (
              <Link key={event._id} href={`/events/${event._id}`}>
                <Card className="p-6 cursor-pointer hover:bg-primary/5 transition-colors">
                  <h3 className="font-bold text-lg mb-2">{event.title}</h3>
                  <p className="text-sm text-muted-foreground mb-3">{event.description}</p>
                  <div className="flex flex-wrap gap-3 text-xs">
                    <span>📍 {event.location}</span>
                    <span>📅 {new Date(event.date).toLocaleDateString("uz-UZ")}</span>
                    <span>👥 {event.participants.length} kishi</span>
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        )}
      </div>
    </main>
  )
}
