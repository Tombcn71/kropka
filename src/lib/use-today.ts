import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

function today() {
  const now = new Date();
  const pad = (value: number) => String(value).padStart(2, "0");
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
}

/** Vandaag als YYYY-MM-DD, of een lege tekst zolang de pagina op de server rendert. */
export const useToday = () => useSyncExternalStore(subscribe, today, () => "");
