"use client"

import { useEffect, useState } from "react"
import { useTelegram } from "@/lib/telegram-context"
import type { Survey } from "@/lib/types"
import { Card } from "@/components/ui/card"
import Link from "next/link"

export default function SurveysPage() {
  const { user, loading } = useTelegram()
  const [surveys, setSurveys] = useState<Survey[]>([])
  const [loadingSurveys, setLoadingSurveys] = useState(true)

  useEffect(() => {
    async function fetchSurveys() {
      try {
        const response = await fetch("/api/surveys")
        const data = await response.json()
        if (data.success) {
          setSurveys(data.surveys)
        }
      } catch (error) {
        console.error("Fetch surveys error:", error)
      } finally {
        setLoadingSurveys(false)
      }
    }

    fetchSurveys()
  }, [])

  if (loading || loadingSurveys) return <div className="p-4">Yuklanmoqda...</div>
  if (!user) return <div className="p-4">Foydalanuvchi topilmadi</div>

  return (
    <main className="min-h-screen bg-background">
      <div className="container max-w-2xl mx-auto p-4">
        <h1 className="text-3xl font-bold mb-6">So'rovnomalar</h1>

        {surveys.length === 0 ? (
          <Card className="p-8 text-center">
            <p className="text-muted-foreground">So'rovnoma topilmadi</p>
          </Card>
        ) : (
          <div className="space-y-4">
            {surveys.map((survey) => (
              <Link key={survey._id} href={`/surveys/${survey._id}`}>
                <Card className="p-6 cursor-pointer hover:bg-primary/5 transition-colors">
                  <h3 className="font-bold text-lg mb-2">{survey.title}</h3>
                  <p className="text-sm text-muted-foreground mb-4">{survey.description}</p>
                  <div className="flex justify-between items-center">
                    <span className="text-xs">Savollar: {survey.questions.length}</span>
                    <span className="text-xs text-primary font-semibold">Javob berish</span>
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
