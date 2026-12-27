"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

import { testMinutes } from "@/data/demo";

const day = 86_400_000;

/** Werkt de pagina vanzelf bij zodra de eerste van deze publicaties afloopt. Zoektekst en invoer blijven staan. */
export function RefreshWhenExpired({ items }: { items: { expiresAt?: string | null }[] }) {
  const router = useRouter();
  const times = items.flatMap((item) => (item.expiresAt ? Date.parse(item.expiresAt) : []));
  const next = times.length > 0 ? Math.min(...times) : undefined;

  useEffect(() => {
    if (next === undefined || next - Date.now() > day) return;
    let timer: ReturnType<typeof setTimeout>;
    const refresh = () => {
      router.refresh();
      timer = setTimeout(refresh, 10_000); // Voor als de klok van de bezoeker iets voorloopt.
    };
    timer = setTimeout(refresh, Math.max(0, next - Date.now()) + 500);
    return () => clearTimeout(timer);
  }, [next, router]);

  return null;
}

/** Toont in de testfase ook wat anderen intussen doen, zoals goedkeuren of laten aflopen. */
export function LiveRefresh() {
  const router = useRouter();
  useEffect(() => {
    if (testMinutes === null) return;
    const refresh = () => {
      if (document.visibilityState === "visible") router.refresh();
    };
    const timer = setInterval(refresh, 15_000);
    document.addEventListener("visibilitychange", refresh);
    return () => {
      clearInterval(timer);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, [router]);
  return null;
}
