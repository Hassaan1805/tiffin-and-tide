import type { Locale, Text } from "@/types/site";

/** Resolves a Text value to a string, falling back to English. */
export function t(text: Text, locale: Locale = "en"): string {
  if (typeof text === "string") return text;
  return text[locale] ?? text.en;
}
