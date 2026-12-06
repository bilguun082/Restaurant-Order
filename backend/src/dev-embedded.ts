import { MongoMemoryReplSet } from "mongodb-memory-server";
import { execSync } from "child_process";
import dotenv from "dotenv";

dotenv.config();

async function runWithEmbeddedMongo() {
  console.log("Starting embedded MongoDB replica set for development...");
  const replSet = await MongoMemoryReplSet.create({
    replSet: { count: 1, storageEngine: "wiredTiger" },
  });

  const baseUri = replSet.getUri();
  const parsedUrl = new URL(baseUri);
  parsedUrl.pathname = "/restaurant_db";
  const uri = parsedUrl.toString();
  console.log(`✓ Embedded MongoDB Replica Set running at: ${uri}`);

  process.env.DATABASE_URL = uri;

  // Run database seed
  try {
    console.log("Populating database with seed data...");
    execSync("npx tsx prisma/seed.ts", {
      stdio: "inherit",
      env: { ...process.env, DATABASE_URL: uri },
    });
  } catch (err) {
    console.error("Seed execution note:", err);
  }

  // Import and start main server
  console.log("Starting Restaurant Ordering backend server...");
  await import("./server.js");
}

runWithEmbeddedMongo().catch((err) => {
  console.error("Embedded Mongo Server Error:", err);
  process.exit(1);
});
