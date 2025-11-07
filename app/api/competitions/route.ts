import { NextResponse } from "next/server"
import { getDatabase } from "@/lib/mongodb"
import type { Competition } from "@/lib/types"

export async function GET() {
  try {
    const db = await getDatabase()
    const competitionsCollection = db.collection<Competition>("competitions")

    const competitions = await competitionsCollection.find({}).sort({ startDate: -1 }).toArray()

    return NextResponse.json({ success: true, competitions })
  } catch (error) {
    console.error("Get competitions error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
