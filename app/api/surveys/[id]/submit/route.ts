import { type NextRequest, NextResponse } from "next/server"
import { getDatabase } from "@/lib/mongodb"
import type { Survey } from "@/lib/types"
import { ObjectId } from "mongodb"

export async function POST(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params
    const body = await request.json()
    const { telegramId, userId, answers } = body

    if (!telegramId || !userId || !answers) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    const db = await getDatabase()
    const surveysCollection = db.collection<Survey>("surveys")

    const result = await surveysCollection.findOneAndUpdate(
      { _id: new ObjectId(id) },
      {
        $push: {
          responses: {
            userId,
            telegramId,
            answers,
            submittedAt: new Date(),
          },
        },
      },
      { returnDocument: "after" },
    )

    if (!result.value) {
      return NextResponse.json({ error: "Survey not found" }, { status: 404 })
    }

    return NextResponse.json({ success: true, survey: result.value })
  } catch (error) {
    console.error("Submit survey error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
