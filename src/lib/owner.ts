import "server-only";

import { createHash, randomUUID } from "node:crypto";
import { cookies } from "next/headers";

// Zolang er geen login is, herkennen we een plaatser aan een geheime cookie.
const cookieName = "kropka_owner";

const hash = (key: string) => createHash("sha256").update(key).digest("hex");

export async function getOwnerHash() {
  const key = (await cookies()).get(cookieName)?.value;
  return key ? hash(key) : null;
}

/** Alleen te gebruiken in een serveractie. */
export async function ensureOwnerHash() {
  const existing = await getOwnerHash();
  if (existing) return existing;
  const key = randomUUID();
  (await cookies()).set(cookieName, key, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 365,
  });
  return hash(key);
}
