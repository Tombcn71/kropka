export const isEmail = (value: string) => /^\S+@\S+\.\S+$/.test(value.trim());

export function isWebUrl(value: string) {
  try {
    return ["http:", "https:"].includes(new URL(value).protocol);
  } catch {
    return false;
  }
}
