import { NextResponse } from "next/server"
import { getDatabase } from "@/lib/mongodb"
import type { Survey } from "@/lib/types"

export async function GET() {
  try {
    const db = await getDatabase()
    const surveysCollection = db.collection<Survey>("surveys")

    const surveys = await surveysCollection.find({ status: "active" }).sort({ createdAt: -1 }).toArray()

    return NextResponse.json({ success: true, surveys })
  } catch (error) {
    console.error("Get surveys error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
