import { type NextRequest, NextResponse } from "next/server"
import { getDatabase } from "@/lib/mongodb"
import type { Event } from "@/lib/types"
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
    const eventsCollection = db.collection<Event>("events")

    const result = await eventsCollection.findOneAndUpdate(
      { _id: new ObjectId(id) },
      {
        $push: {
          participants: {
            userId,
            telegramId,
            joinedAt: new Date(),
          },
        },
      },
      { returnDocument: "after" },
    )

    if (!result.value) {
      return NextResponse.json({ error: "Event not found" }, { status: 404 })
    }

    return NextResponse.json({ success: true, event: result.value })
  } catch (error) {
    console.error("Join event error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
