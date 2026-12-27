import { useSyncExternalStore } from "react";

/** Kleine opslag in de browser die componenten automatisch bijwerkt. */
export function createBrowserStore<T>(
  key: string,
  initial: T,
  kind: "localStorage" | "sessionStorage",
  isValid: (value: unknown) => value is T,
) {
  const listeners = new Set<() => void>();
  let current: T | undefined;

  function read(): T {
    try {
      const value: unknown = JSON.parse(window[kind].getItem(key) ?? "null");
      return isValid(value) ? value : initial;
    } catch {
      return initial;
    }
  }

  const get = () => (current ??= read());
  const notify = () => listeners.forEach((listener) => listener());

  function onStorage(event: StorageEvent) {
    if (event.key !== key && event.key !== null) return;
    current = undefined;
    notify();
  }

  function subscribe(listener: () => void) {
    if (listeners.size === 0) window.addEventListener("storage", onStorage);
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
      if (listeners.size === 0) window.removeEventListener("storage", onStorage);
    };
  }

  /** Geeft `false` terug als de browser het opslaan weigert. */
  function set(value: T) {
    let saved = true;
    try {
      window[kind].setItem(key, JSON.stringify(value));
    } catch {
      saved = false;
    }
    current = value;
    notify();
    return saved;
  }

  const useValue = () => useSyncExternalStore(subscribe, get, () => initial);

  return { get, set, useValue };
}
