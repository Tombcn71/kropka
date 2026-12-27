import "server-only";

import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";

import * as schema from "./schema";

const connect = (url: string) => drizzle(neon(url), { schema });

let db: ReturnType<typeof connect> | undefined;

/** Maakt pas verbinding bij het eerste gebruik, zodat de build geen database nodig heeft. */
export function getDb() {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error("DATABASE_URL ontbreekt. Zie .env.example.");
  return (db ??= connect(url));
}
