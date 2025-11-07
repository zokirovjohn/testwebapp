import { type NextRequest, NextResponse } from "next/server"
import { getDatabase } from "@/lib/mongodb"
import type { Survey } from "@/lib/types"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { title, description, questions, createdBy, deadline } = body

    const db = await getDatabase()

    // Check if user is admin
    const adminsCollection = db.collection("admins")
    const isAdmin = await adminsCollection.findOne({
      telegramId: createdBy,
    })

    if (!isAdmin) {
      return NextResponse.json({ error: "Unauthorized. Admin access required." }, { status: 403 })
    }

    const newSurvey: Survey = {
      title,
      description,
      questions,
      createdBy: createdBy.toString(),
      deadline: deadline ? new Date(deadline) : undefined,
      status: "active",
      responses: [],
      createdAt: new Date(),
      updatedAt: new Date(),
    }

    const surveysCollection = db.collection("surveys")
    const result = await surveysCollection.insertOne(newSurvey)

    return NextResponse.json({ success: true, surveyId: result.insertedId })
  } catch (error) {
    console.error("Create survey error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
