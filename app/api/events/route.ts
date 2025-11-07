import { NextResponse } from "next/server"
import { getDatabase } from "@/lib/mongodb"
import type { Event } from "@/lib/types"

export async function GET() {
  try {
    const db = await getDatabase()
    const eventsCollection = db.collection<Event>("events")

    const events = await eventsCollection.find({}).sort({ date: -1 }).toArray()

    return NextResponse.json({ success: true, events })
  } catch (error) {
    console.error("Get events error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
