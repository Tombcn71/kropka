CREATE TYPE "public"."payment_status" AS ENUM('free', 'open', 'paid');--> statement-breakpoint
ALTER TABLE "ads" ADD COLUMN "payment" "payment_status" DEFAULT 'free' NOT NULL;--> statement-breakpoint
ALTER TABLE "ads" ADD COLUMN "amount_cents" integer DEFAULT 0 NOT NULL;--> statement-breakpoint
ALTER TABLE "ads" ADD COLUMN "paid_at" timestamp with time zone;