import { type NextRequest, NextResponse } from "next/server"
import { getDatabase } from "@/lib/mongodb"
import type { Competition } from "@/lib/types"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { title, description, rules, startDate, endDate, prize, createdBy } = body

    const db = await getDatabase()

    // Check if user is admin
    const adminsCollection = db.collection("admins")
    const isAdmin = await adminsCollection.findOne({
      telegramId: createdBy,
    })

    if (!isAdmin) {
      return NextResponse.json({ error: "Unauthorized. Admin access required." }, { status: 403 })
    }

    const newCompetition: Competition = {
      title,
      description,
      rules,
      startDate: new Date(startDate),
      endDate: new Date(endDate),
      prize,
      createdBy: createdBy.toString(),
      participants: [],
      createdAt: new Date(),
      updatedAt: new Date(),
    }

    const competitionsCollection = db.collection("competitions")
    const result = await competitionsCollection.insertOne(newCompetition)

    return NextResponse.json({
      success: true,
      competitionId: result.insertedId,
    })
  } catch (error) {
    console.error("Create competition error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
