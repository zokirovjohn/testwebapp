import { type NextRequest, NextResponse } from "next/server"
import { getDatabase } from "@/lib/mongodb"
import type { Competition } from "@/lib/types"
import { ObjectId } from "mongodb"

export async function POST(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params
    const body = await request.json()
    const { telegramId, userId } = body

    if (!telegramId || !userId) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    const db = await getDatabase()
    const competitionsCollection = db.collection<Competition>("competitions")

    const result = await competitionsCollection.findOneAndUpdate(
      { _id: new ObjectId(id) },
      {
        $push: {
          participants: {
            userId,
            telegramId,
            score: 0,
            joinedAt: new Date(),
          },
        },
      },
      { returnDocument: "after" },
    )

    if (!result.value) {
      return NextResponse.json({ error: "Competition not found" }, { status: 404 })
    }

    return NextResponse.json({ success: true, competition: result.value })
  } catch (error) {
    console.error("Join competition error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
