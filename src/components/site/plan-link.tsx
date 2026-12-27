"use client";

import type { ReactNode } from "react";

import type { PlanId } from "@/data/plans";
import { useI18n } from "@/i18n/client";
import { startWithPlan } from "@/lib/draft-store";

import { ButtonLink } from "./layout-parts";

type Props = {
  plan: PlanId;
  /** Stap 2 slaat de pakketkeuze over. */
  step?: 1 | 2;
  variant?: "default" | "outline";
  size?: "default" | "sm";
  className?: string;
  "aria-label"?: string;
  children: ReactNode;
};

/** Opent het formulier met dit pakket alvast gekozen. */
export function PlanLink({ plan, step = 1, ...props }: Props) {
  const { lang } = useI18n();
  // Het pakket staat ook in de link, voor een klik vóórdat de pagina interactief is.
  return <ButtonLink href={`/${lang}/dodaj#${plan}:${step}`} onClick={() => startWithPlan(plan, step)} {...props} />;
}
