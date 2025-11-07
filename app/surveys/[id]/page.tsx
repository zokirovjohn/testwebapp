"use client"

import { useEffect, useState } from "react"
import { useTelegram } from "@/lib/telegram-context"
import { useParams, useRouter } from "next/navigation"
import type { Survey } from "@/lib/types"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export default function SurveyDetailPage() {
  const { user, loading } = useTelegram()
  const params = useParams()
  const router = useRouter()
  const [survey, setSurvey] = useState<Survey | null>(null)
  const [loadingSurvey, setLoadingSurvey] = useState(true)
  const [answers, setAnswers] = useState<Record<string, any>>({})
  const [submitting, setSubmitting] = useState(false)

  const surveyId = params.id as string

  useEffect(() => {
    if (!surveyId) return

    async function fetchSurvey() {
      try {
        const response = await fetch(`/api/surveys?id=${surveyId}`)
        const data = await response.json()
        if (data.success && data.surveys.length > 0) {
          setSurvey(data.surveys[0])
        }
      } catch (error) {
        console.error("Fetch survey error:", error)
      } finally {
        setLoadingSurvey(false)
      }
    }

    fetchSurvey()
  }, [surveyId])

  const handleAnswerChange = (questionId: string, value: any) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: value,
    }))
  }

  const handleSubmit = async () => {
    if (!survey || !user) return

    setSubmitting(true)
    try {
      const response = await fetch(`/api/surveys/${surveyId}/submit`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          telegramId: user.telegramId,
          userId: user._id,
          answers,
        }),
      })

      if (response.ok) {
        router.push("/surveys")
      }
    } catch (error) {
      console.error("Submit survey error:", error)
    } finally {
      setSubmitting(false)
    }
  }

  if (loading || loadingSurvey) return <div className="p-4">Yuklanmoqda...</div>
  if (!user || !survey) return <div className="p-4">So'rovnoma topilmadi</div>

  return (
    <main className="min-h-screen bg-background">
      <div className="container max-w-2xl mx-auto p-4">
        <h1 className="text-2xl font-bold mb-2">{survey.title}</h1>
        <p className="text-muted-foreground mb-6">{survey.description}</p>

        <div className="space-y-6 mb-8">
          {survey.questions.map((question) => (
            <Card key={question.id} className="p-6">
              <h3 className="font-semibold mb-4">
                {question.text}
                {question.required && <span className="text-destructive ml-1">*</span>}
              </h3>

              {question.type === "text" && (
                <input
                  type="text"
                  value={answers[question.id] || ""}
                  onChange={(e) => handleAnswerChange(question.id, e.target.value)}
                  placeholder="Javob kiriting..."
                  className="w-full px-3 py-2 border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                />
              )}

              {question.type === "textarea" && (
                <textarea
                  value={answers[question.id] || ""}
                  onChange={(e) => handleAnswerChange(question.id, e.target.value)}
                  placeholder="Javob kiriting..."
                  rows={4}
                  className="w-full px-3 py-2 border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                />
              )}

              {question.type === "radio" && (
                <div className="space-y-2">
                  {question.options?.map((option) => (
                    <label key={option} className="flex items-center">
                      <input
                        type="radio"
                        name={question.id}
                        value={option}
                        checked={answers[question.id] === option}
                        onChange={(e) => handleAnswerChange(question.id, e.target.value)}
                        className="mr-2"
                      />
                      <span className="text-sm">{option}</span>
                    </label>
                  ))}
                </div>
              )}

              {question.type === "checkbox" && (
                <div className="space-y-2">
                  {question.options?.map((option) => (
                    <label key={option} className="flex items-center">
                      <input
                        type="checkbox"
                        checked={(answers[question.id] || []).includes(option)}
                        onChange={(e) => {
                          const current = answers[question.id] || []
                          const updated = e.target.checked ? [...current, option] : current.filter((o) => o !== option)
                          handleAnswerChange(question.id, updated)
                        }}
                        className="mr-2"
                      />
                      <span className="text-sm">{option}</span>
                    </label>
                  ))}
                </div>
              )}
            </Card>
          ))}
        </div>

        <Button onClick={handleSubmit} disabled={submitting} className="w-full" size="lg">
          {submitting ? "Yuborilmoqda..." : "Javoblarni Yuborish"}
        </Button>
      </div>
    </main>
  )
}
