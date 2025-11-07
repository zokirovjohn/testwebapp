import { type NextRequest, NextResponse } from "next/server"
import { getDatabase } from "@/lib/mongodb"
import type { Event } from "@/lib/types"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { title, description, image, date, location, createdBy } = body

    const db = await getDatabase()

    // Check if user is admin
    const adminsCollection = db.collection("admins")
    const isAdmin = await adminsCollection.findOne({
      telegramId: createdBy,
    })

    if (!isAdmin) {
      return NextResponse.json({ error: "Unauthorized. Admin access required." }, { status: 403 })
    }

    const newEvent: Event = {
      title,
      description,
      image,
      date: new Date(date),
      location,
      createdBy: createdBy.toString(),
      participants: [],
      createdAt: new Date(),
      updatedAt: new Date(),
    }

    const eventsCollection = db.collection("events")
    const result = await eventsCollection.insertOne(newEvent)

    return NextResponse.json({ success: true, eventId: result.insertedId })
  } catch (error) {
    console.error("Create event error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
