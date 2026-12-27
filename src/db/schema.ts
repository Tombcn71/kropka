import { boolean, date, index, integer, jsonb, pgEnum, pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";

import type { ArticleCategory } from "@/data/article-options";
import type { PlanId } from "@/data/plans";
import type { Lang } from "@/i18n/config";
import type { CategoryId } from "@/i18n/pl";
import type { ArticleTexts } from "@/lib/article-form";

export const adStatus = pgEnum("ad_status", ["pending", "approved", "rejected"]);

export const paymentStatus = pgEnum("payment_status", ["free", "open", "paid"]);

const id = uuid("id").primaryKey().defaultRandom();
const createdAt = timestamp("created_at", { withTimezone: true }).notNull().defaultNow();

export const ads = pgTable(
  "ads",
  {
    id,
    /** Hash van de sleutel in de cookie van de plaatser. */
    ownerHash: text("owner_hash").notNull(),
    status: adStatus("status").notNull().default("pending"),
    payment: paymentStatus("payment").notNull().default("free"),
    amountCents: integer("amount_cents").notNull().default(0),
    paidAt: timestamp("paid_at", { withTimezone: true }),
    plan: text("plan").$type<PlanId>().notNull(),
    category: text("category").$type<CategoryId>().notNull(),
    title: text("title").notNull(),
    city: text("city").notNull(),
    description: text("description").notNull(),
    name: text("name").notNull(),
    email: text("email").notNull(),
    url: text("url"),
    imageUrl: text("image_url"),
    createdAt,
    expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
  },
  (table) => [
    index("ads_status_expires_idx").on(table.status, table.expiresAt),
    index("ads_owner_idx").on(table.ownerHash),
  ],
);

export const newsletterSubscribers = pgTable("newsletter_subscribers", {
  id,
  email: text("email").notNull().unique(),
  lang: text("lang").$type<Lang>().notNull(),
  createdAt,
});

export const contactMessages = pgTable("contact_messages", {
  id,
  /** Id van de vermelding: een advertentie uit de database of vaste voorbeeldinhoud. */
  itemId: text("item_id").notNull(),
  itemTitle: text("item_title").notNull(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  message: text("message").notNull(),
  lang: text("lang").$type<Lang>().notNull(),
  createdAt,
});

/** Blogartikelen, geschreven in het beheer. */
export const articles = pgTable("articles", {
  /** Ook het laatste deel van het webadres. */
  slug: text("slug").primaryKey(),
  texts: jsonb("texts").$type<ArticleTexts>().notNull(),
  category: text("category").$type<ArticleCategory>().notNull(),
  date: date("date", { mode: "string" }).notNull(),
  imageUrl: text("image_url"),
  published: boolean("published").notNull().default(false),
  createdAt,
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});
