import { siteConfig } from "@/config/site";
import { themePresets } from "@/config/themes";
import type { ThemeTokens } from "@/types/site";

const CSS_VAR: Record<keyof ThemeTokens, string> = {
  bg: "--bg",
  surface: "--surface",
  surface2: "--surface-2",
  inverse: "--inverse",
  onInverse: "--on-inverse",
  text: "--text",
  muted: "--muted",
  primary: "--primary",
  primaryHover: "--primary-hover",
  onPrimary: "--on-primary",
  accent: "--accent",
  border: "--border",
  inputBorder: "--input-border",
  success: "--success",
  error: "--error",
  veg: "--veg",
  nonveg: "--nonveg",
  whatsapp: "--whatsapp",
};

export function getThemeTokens(): ThemeTokens {
  const { preset, overrides } = siteConfig.theme;
  return { ...themePresets[preset], ...overrides };
}

function isDark(hex: string): boolean {
  const n = parseInt(hex.replace("#", ""), 16);
  const r = (n >> 16) & 255;
  const g = (n >> 8) & 255;
  const b = n & 255;
  return 0.2126 * r + 0.7152 * g + 0.0722 * b < 128;
}

/** The :root block injected into <head> by the root layout. */
export function getThemeCss(): string {
  const tokens = getThemeTokens();
  const vars = (Object.keys(CSS_VAR) as (keyof ThemeTokens)[])
    .map((key) => `${CSS_VAR[key]}:${tokens[key]};`)
    .join("");
  return `:root{${vars}color-scheme:${isDark(tokens.bg) ? "dark" : "light"};}`;
}
