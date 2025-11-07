"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.connectToDatabase = connectToDatabase;
exports.getDatabase = getDatabase;
exports.getCollection = getCollection;
const mongodb_1 = require("mongodb");
let cachedClient = null;
let cachedDb = null;
async function connectToDatabase() {
    if (cachedClient && cachedDb) {
        return { client: cachedClient, db: cachedDb };
    }
    const mongoUri = process.env.MONGODB_URI;
    if (!mongoUri) {
        throw new Error("MONGODB_URI environment variable is not defined");
    }
    try {
        const client = new mongodb_1.MongoClient(mongoUri);
        await client.connect();
        console.log("[v0] Connected to MongoDB");
        const db = client.db("telegram_webapp");
        cachedClient = client;
        cachedDb = db;
        return { client, db };
    }
    catch (error) {
        console.error("[v0] MongoDB connection error:", error);
        throw error;
    }
}
async function getDatabase() {
    const { db } = await connectToDatabase();
    return db;
}
async function getCollection(name) {
    const db = await getDatabase();
    return db.collection(name);
}
