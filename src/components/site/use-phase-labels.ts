import { useI18n } from "@/i18n/client";

/** Namen van de fasen waarin een publicatie kan zitten. */
export function usePhaseLabels() {
  const { t } = useI18n();
  return {
    open: t.paymentOpen, pending: t.statusPending, online: t.statusApproved, rejected: t.statusRejected, expired: t.statusExpired,
  };
}
