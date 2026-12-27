export const isEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());

export function isWebUrl(value: string) {
  try {
    return ["http:", "https:"].includes(new URL(value).protocol);
  } catch {
    return false;
  }
}

/** Maximale lengtes, voor de formulieren en de server. */
export const limits = { title: 120, city: 80, name: 120, email: 200, url: 500, desc: 3000, message: 3000 };
