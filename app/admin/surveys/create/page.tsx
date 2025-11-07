"use client"

import { useState } from "react"
import { useTelegram } from "@/lib/telegram-context"
import { useRouter } from "next/navigation"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

interface Question {
  id: string
  text: string
  type: "text" | "radio" | "checkbox" | "textarea"
  options: string[]
  required: boolean
}

export default function CreateSurveyPage() {
  const { user, loading } = useTelegram()
  const router = useRouter()
  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const [questions, setQuestions] = useState<Question[]>([])
  const [deadline, setDeadline] = useState("")
  const [creating, setCreating] = useState(false)

  if (loading) return <div className="p-4">Yuklanmoqda...</div>
  if (!user) return <div className="p-4">Foydalanuvchi topilmadi</div>
  if (!user.isAdmin) return <div className="p-4">Admin ruxsati kerak</div>

  const addQuestion = () => {
    const newQuestion: Question = {
      id: Date.now().toString(),
      text: "",
      type: "text",
      options: [],
      required: false,
    }
    setQuestions([...questions, newQuestion])
  }

  const updateQuestion = (id: string, updates: Partial<Question>) => {
    setQuestions(questions.map((q) => (q.id === id ? { ...q, ...updates } : q)))
  }

  const removeQuestion = (id: string) => {
    setQuestions(questions.filter((q) => q.id !== id))
  }

  const handleCreate = async () => {
    if (!title || questions.length === 0) {
      alert("Sarlavha va kamida bitta savol kerak")
      return
    }

    setCreating(true)
    try {
      const response = await fetch("/api/admin/surveys", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          description,
          questions,
          createdBy: user.telegramId,
          deadline: deadline ? new Date(deadline) : null,
        }),
      })

      if (response.ok) {
        router.push("/admin")
      }
    } catch (error) {
      console.error("Create survey error:", error)
    } finally {
      setCreating(false)
    }
  }

  return (
    <main className="min-h-screen bg-background">
      <div className="container max-w-2xl mx-auto p-4">
        <h1 className="text-3xl font-bold mb-6">So'rovnoma Yaratish</h1>

        <Card className="p-6 mb-6">
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium">Sarlavha</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="So'rovnoma sarlavhasi"
                className="w-full mt-2 px-3 py-2 border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            <div>
              <label className="text-sm font-medium">Tavsifi</label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="So'rovnoma tavsifi"
                rows={3}
                className="w-full mt-2 px-3 py-2 border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            <div>
              <label className="text-sm font-medium">Muddat (ixtiyoriy)</label>
              <input
                type="datetime-local"
                value={deadline}
                onChange={(e) => setDeadline(e.target.value)}
                className="w-full mt-2 px-3 py-2 border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
          </div>
        </Card>

        <div className="mb-6">
          <h2 className="text-xl font-bold mb-4">Savollar</h2>
          <div className="space-y-4">
            {questions.map((question) => (
              <Card key={question.id} className="p-6">
                <div className="space-y-3">
                  <input
                    type="text"
                    value={question.text}
                    onChange={(e) => updateQuestion(question.id, { text: e.target.value })}
                    placeholder="Savol matni"
                    className="w-full px-3 py-2 border border-input rounded-lg"
                  />

                  <select
                    value={question.type}
                    onChange={(e) =>
                      updateQuestion(question.id, {
                        type: e.target.value as any,
                      })
                    }
                    className="w-full px-3 py-2 border border-input rounded-lg"
                  >
                    <option value="text">Matn</option>
                    <option value="textarea">Uzun matn</option>
                    <option value="radio">Bitta tanlash</option>
                    <option value="checkbox">Ko'p tanlash</option>
                  </select>

                  {(question.type === "radio" || question.type === "checkbox") && (
                    <input
                      type="text"
                      value={question.options.join(", ")}
                      onChange={(e) =>
                        updateQuestion(question.id, {
                          options: e.target.value.split(",").map((o) => o.trim()),
                        })
                      }
                      placeholder="Variantlar (vergul bilan ajratilgan)"
                      className="w-full px-3 py-2 border border-input rounded-lg"
                    />
                  )}

                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      checked={question.required}
                      onChange={(e) => updateQuestion(question.id, { required: e.target.checked })}
                      className="mr-2"
                    />
                    <span className="text-sm">Majburiy</span>
                  </label>

                  <Button onClick={() => removeQuestion(question.id)} variant="outline" className="w-full">
                    Olib tashlash
                  </Button>
                </div>
              </Card>
            ))}
          </div>

          <Button onClick={addQuestion} variant="outline" className="w-full mt-4 bg-transparent">
            Savol Qo'shish
          </Button>
        </div>

        <Button onClick={handleCreate} disabled={creating} className="w-full" size="lg">
          {creating ? "Yaratilmoqda..." : "So'rovnoma Yaratish"}
        </Button>
      </div>
    </main>
  )
}
