import { MongoClient } from "mongodb";

const allowedOrigins = (process.env.COOKIE_PREFERENCE_ALLOWED_ORIGINS || "")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

let mongoClient;

const getMongoClient = async () => {
  if (!process.env.MONGODB_URI) {
    throw new Error("MONGODB_URI is not configured");
  }

  if (!mongoClient) {
    mongoClient = new MongoClient(process.env.MONGODB_URI);
  }

  await mongoClient.connect();
  return mongoClient;
};

export default async function handler(req, res) {
  const requestOrigin = req.headers.origin || "";
  if (
    allowedOrigins.length > 0 &&
    requestOrigin &&
    allowedOrigins.includes(requestOrigin)
  ) {
    res.setHeader("Access-Control-Allow-Origin", requestOrigin);
  } else if (allowedOrigins.length === 0) {
    res.setHeader("Access-Control-Allow-Origin", "*");
  }

  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  res.setHeader("Vary", "Origin");

  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }

  if (req.method === "GET") {
    const visitorId = req.query?.visitorId;
    if (
      typeof visitorId !== "string" ||
      visitorId.length < 1 ||
      visitorId.length > 128
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid visitor ID",
      });
    }

    try {
      const client = await getMongoClient();
      const databaseName = process.env.MONGODB_DB_NAME || "supporticon";
      const collectionName =
        process.env.MONGODB_COOKIE_COLLECTION || "cookiePreferences";
      const collection = client.db(databaseName).collection(collectionName);
      const saved = await collection.findOne(
        { visitorId },
        {
          projection: {
            _id: 0,
            essential: 1,
            functional: 1,
            analytics: 1,
            marketing: 1,
            updatedAt: 1,
          },
        },
      );

      return res.status(200).json({
        success: true,
        preferences: saved
          ? {
              essential: true,
              functional: saved.functional,
              analytics: saved.analytics,
              marketing: saved.marketing,
              updatedAt: saved.updatedAt,
            }
          : null,
      });
    } catch (error) {
      console.error("MongoDB cookie preference lookup error:", error);
      return res.status(500).json({
        success: false,
        message: "Could not load cookie preferences",
      });
    }
  }

  if (req.method !== "POST") {
    return res.status(405).json({ success: false, message: "Method not allowed" });
  }

  let body = req.body;
  if (typeof body === "string") {
    try {
      body = JSON.parse(body);
    } catch {
      return res.status(400).json({
        success: false,
        message: "Invalid JSON",
      });
    }
  }

  const { visitorId, essential, functional, analytics, marketing } = body || {};
  const booleans = [essential, functional, analytics, marketing];

  if (
    typeof visitorId !== "string" ||
    visitorId.length < 1 ||
    visitorId.length > 128 ||
    booleans.some((value) => typeof value !== "boolean") ||
    essential !== true
  ) {
    return res.status(400).json({
      success: false,
      message: "Invalid cookie preference data",
    });
  }

  try {
    const client = await getMongoClient();
    const databaseName = process.env.MONGODB_DB_NAME || "supporticon";
    const collectionName =
      process.env.MONGODB_COOKIE_COLLECTION || "cookiePreferences";
    const collection = client.db(databaseName).collection(collectionName);

    await collection.updateOne(
      { visitorId },
      {
        $set: {
          essential: true,
          functional,
          analytics,
          marketing,
          updatedAt: new Date(),
        },
        $setOnInsert: {
          visitorId,
          createdAt: new Date(),
        },
      },
      { upsert: true },
    );

    return res.status(200).json({
      success: true,
      message: "Cookie preferences saved",
    });
  } catch (error) {
    console.error("MongoDB cookie preference error:", error);
    return res.status(500).json({
      success: false,
      message: "Could not save cookie preferences",
    });
  }
}
