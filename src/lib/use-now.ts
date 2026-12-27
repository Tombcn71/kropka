import { useSyncExternalStore } from "react";

function subscribe(update: () => void) {
  const timer = setInterval(update, 1000);
  return () => clearInterval(timer);
}

const seconds = () => Math.floor(Date.now() / 1000);

/** De tijd in hele seconden, of 0 zolang de pagina op de server rendert. */
export const useNow = () => useSyncExternalStore(subscribe, seconds, () => 0);
