import { randomUUID } from "crypto";
import { Redis } from "@upstash/redis";

/**
 * Guest wishes storage backed by Upstash Redis.
 *
 * Why not the local JSON file this used to use?
 * Vercel's serverless functions run on a read-only filesystem, so writing
 * to a JSON file on disk (data/wishes.json) works locally but silently
 * fails in production — that was the cause of the "Could not save your
 * wish" / "Couldn't load wishes" errors. Redis is a hosted, persistent
 * store that works the same way in local dev and in production.
 *
 * Setup (takes ~2 minutes):
 * 1. Create a free Redis database at https://console.upstash.com
 * 2. Copy the "UPSTASH_REDIS_REST_URL" and "UPSTASH_REDIS_REST_TOKEN"
 *    values from the database's REST API tab.
 * 3. Add them to a local .env.local file (see .env.example) for dev,
 *    AND to Vercel → Project → Settings → Environment Variables for prod.
 * 4. Redeploy on Vercel after adding the env vars.
 */

export interface Wish {
  id: string;
  name: string;
  message: string;
  createdAt: string; // ISO timestamp
}

export interface NewWishInput {
  name: string;
  message: string;
}

const WISHES_KEY = "wedding:wishes";

let redis: Redis | null = null;
function getClient(): Redis {
  if (!process.env.UPSTASH_REDIS_REST_URL || !process.env.UPSTASH_REDIS_REST_TOKEN) {
    throw new Error(
      "Missing UPSTASH_REDIS_REST_URL / UPSTASH_REDIS_REST_TOKEN env vars. " +
        "Set them locally in .env.local and in Vercel → Settings → Environment Variables."
    );
  }
  if (!redis) {
    redis = new Redis({
      url: process.env.UPSTASH_REDIS_REST_URL,
      token: process.env.UPSTASH_REDIS_REST_TOKEN,
    });
  }
  return redis;
}

/** Returns all wishes, newest first. */
export async function getWishes(): Promise<Wish[]> {
  const client = getClient();
  // Stored as a Redis list, newest pushed to the head (see addWish).
  const raw = await client.lrange<Wish>(WISHES_KEY, 0, -1);
  return raw ?? [];
}

/** Appends a new wish and returns it. */
export async function addWish(input: NewWishInput): Promise<Wish> {
  const client = getClient();
  const wish: Wish = {
    id: randomUUID(),
    name: input.name.trim(),
    message: input.message.trim(),
    createdAt: new Date().toISOString(),
  };
  // LPUSH puts the newest wish at the head of the list, so getWishes()
  // doesn't need to re-sort on every read.
  await client.lpush(WISHES_KEY, wish);
  return wish;
}
