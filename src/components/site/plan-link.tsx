"use client";

import type { ReactNode } from "react";

import type { PlanId } from "@/data/plans";
import { useI18n } from "@/i18n/client";
import { startWithPlan } from "@/lib/draft-store";

import { ButtonLink } from "./layout-parts";

type Props = {
  plan: PlanId;
  variant?: "default" | "outline";
  className?: string;
  children: ReactNode;
};

/** Opent het formulier met dit pakket alvast gekozen. */
export function PlanLink({ plan, ...props }: Props) {
  const { lang } = useI18n();
  return <ButtonLink href={`/${lang}/dodaj`} onClick={() => startWithPlan(plan)} {...props} />;
}
