// @ts-ignore
const dotenv = require("dotenv");
dotenv.config();

import { connectToDatabase } from "../lib/mongodb.js"
import type { User, Survey, Event, Competition, Admin } from "../lib/types.js"

async function createCollections() {
  try {
    console.log("[v0] Starting database initialization...")
    const { db } = await connectToDatabase()

    // Create users collection
    try {
      await db.createCollection("users")
      console.log("[v0] Created 'users' collection")
    } catch (e: any) {
      if (e.codeName !== "NamespaceExists") throw e
      console.log("[v0] 'users' collection already exists")
    }

    // Create indexes for users
    const usersCollection = db.collection<User>("users")
    await usersCollection.createIndex({ telegramId: 1 }, { unique: true })
    console.log("[v0] Created unique index on users.telegramId")

    // Create surveys collection
    try {
      await db.createCollection("surveys")
      console.log("[v0] Created 'surveys' collection")
    } catch (e: any) {
      if (e.codeName !== "NamespaceExists") throw e
      console.log("[v0] 'surveys' collection already exists")
    }

    const surveysCollection = db.collection<Survey>("surveys")
    await surveysCollection.createIndex({ createdAt: -1 })
    await surveysCollection.createIndex({ status: 1 })
    console.log("[v0] Created indexes on surveys")

    // Create events collection
    try {
      await db.createCollection("events")
      console.log("[v0] Created 'events' collection")
    } catch (e: any) {
      if (e.codeName !== "NamespaceExists") throw e
      console.log("[v0] 'events' collection already exists")
    }

    const eventsCollection = db.collection<Event>("events")
    await eventsCollection.createIndex({ date: -1 })
    await eventsCollection.createIndex({ createdAt: -1 })
    console.log("[v0] Created indexes on events")

    // Create competitions collection
    try {
      await db.createCollection("competitions")
      console.log("[v0] Created 'competitions' collection")
    } catch (e: any) {
      if (e.codeName !== "NamespaceExists") throw e
      console.log("[v0] 'competitions' collection already exists")
    }

    const competitionsCollection = db.collection<Competition>("competitions")
    await competitionsCollection.createIndex({ startDate: -1 })
    await competitionsCollection.createIndex({ endDate: -1 })
    console.log("[v0] Created indexes on competitions")

    // Create admins collection
    try {
      await db.createCollection("admins")
      console.log("[v0] Created 'admins' collection")
    } catch (e: any) {
      if (e.codeName !== "NamespaceExists") throw e
      console.log("[v0] 'admins' collection already exists")
    }

    const adminsCollection = db.collection<Admin>("admins")
    await adminsCollection.createIndex({ telegramId: 1 }, { unique: true })
    console.log("[v0] Created unique index on admins.telegramId")

    console.log("[v0] Database initialization completed successfully!")
  } catch (error) {
    console.error("[v0] Database initialization failed:", error)
    process.exit(1)
  }
}

createCollections()
