import { type NextRequest, NextResponse } from "next/server"
import { getDatabase } from "@/lib/mongodb"
import type { User } from "@/lib/types"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { telegramId, firstName, lastName, username, photoUrl } = body

    if (!telegramId || !firstName) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    const db = await getDatabase()
    const usersCollection = db.collection<User>("users")

    // Find or create user
    let user = await usersCollection.findOne({ telegramId })

    if (!user) {
      const newUser: User = {
        telegramId,
        firstName,
        lastName: lastName || "",
        username,
        photoUrl,
        isAdmin: false,
        createdAt: new Date(),
        updatedAt: new Date(),
      }

      const result = await usersCollection.insertOne(newUser)
      user = { ...newUser, _id: result.insertedId.toString() }
    } else {
      // Update existing user
      await usersCollection.updateOne(
        { telegramId },
        {
          $set: {
            firstName,
            lastName: lastName || user.lastName || "",
            username: username || user.username,
            photoUrl: photoUrl || user.photoUrl,
            updatedAt: new Date(),
          },
        },
      )
    }

    return NextResponse.json({
      success: true,
      user: {
        _id: user._id,
        telegramId: user.telegramId,
        firstName: user.firstName,
        lastName: user.lastName,
        phone: user.phone,
        room: user.room,
        email: user.email,
        isAdmin: user.isAdmin,
      },
    })
  } catch (error) {
    console.error("Login error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
