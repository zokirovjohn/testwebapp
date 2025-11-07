import { type NextRequest, NextResponse } from "next/server"
import { MongoClient } from "mongodb"

const MONGODB_URI = process.env.MONGODB_URI!
const DB_NAME = "telegram_webapp"
const ADMIN_PASSWORD = process.env.ADMIN_INIT_PASSWORD || "admin123"

export async function POST(req: NextRequest) {
  try {
    const { password } = await req.json()

    if (password !== ADMIN_PASSWORD) {
      return NextResponse.json({ error: "Noto'g'ri parol" }, { status: 401 })
    }

    const client = new MongoClient(MONGODB_URI)

    try {
      await client.connect()
      const db = client.db(DB_NAME)

      const collectionsToCreate = ["users", "surveys", "events", "competitions", "admins"]

      for (const collectionName of collectionsToCreate) {
        try {
          await db.createCollection(collectionName)
        } catch (error: any) {
          if (error.codeName !== "NamespaceExists") {
            throw error
          }
        }
      }

      // Create indexes
      const usersCollection = db.collection("users")
      await usersCollection.createIndex({ telegramId: 1 }, { unique: true })

      const surveysCollection = db.collection("surveys")
      await surveysCollection.createIndex({ createdAt: -1 })

      const eventsCollection = db.collection("events")
      await eventsCollection.createIndex({ date: -1 })

      const competitionsCollection = db.collection("competitions")
      await competitionsCollection.createIndex({ startDate: -1 })

      const adminsCollection = db.collection("admins")
      await adminsCollection.createIndex({ telegramId: 1 }, { unique: true })

      return NextResponse.json({
        success: true,
        message: "Database collections va indexes muvaffaqiyatli yaratildi!",
      })
    } finally {
      await client.close()
    }
  } catch (error) {
    console.error("[v0] Database init error:", error)
    return NextResponse.json({ error: "Database initialization xatosi" }, { status: 500 })
  }
}
