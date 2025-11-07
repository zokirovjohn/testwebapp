"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const mongodb_1 = require("mongodb");
const MONGODB_URI = process.env.MONGODB_URI;
const DB_NAME = "telegram_webapp";
async function initializeDatabase() {
    const client = new mongodb_1.MongoClient(MONGODB_URI);
    try {
        await client.connect();
        console.log("Connected to MongoDB");
        const db = client.db(DB_NAME);
        // Create collections
        const collectionsToCreate = ["users", "surveys", "events", "competitions", "admins"];
        for (const collectionName of collectionsToCreate) {
            try {
                await db.createCollection(collectionName);
                console.log(`Collection '${collectionName}' created`);
            }
            catch (error) {
                if (error.codeName === "NamespaceExists") {
                    console.log(`Collection '${collectionName}' already exists`);
                }
                else {
                    throw error;
                }
            }
        }
        // Create indexes
        const usersCollection = db.collection("users");
        await usersCollection.createIndex({ telegramId: 1 }, { unique: true });
        console.log("Created unique index on users.telegramId");
        const surveysCollection = db.collection("surveys");
        await surveysCollection.createIndex({ createdAt: -1 });
        console.log("Created index on surveys.createdAt");
        const eventsCollection = db.collection("events");
        await eventsCollection.createIndex({ date: -1 });
        console.log("Created index on events.date");
        const competitionsCollection = db.collection("competitions");
        await competitionsCollection.createIndex({ startDate: -1 });
        console.log("Created index on competitions.startDate");
        const adminsCollection = db.collection("admins");
        await adminsCollection.createIndex({ telegramId: 1 }, { unique: true });
        console.log("Created unique index on admins.telegramId");
        console.log("Database initialization completed successfully!");
    }
    catch (error) {
        console.error("Database initialization failed:", error);
        process.exit(1);
    }
    finally {
        await client.close();
    }
}
initializeDatabase();
