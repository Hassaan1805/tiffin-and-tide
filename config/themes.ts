/**
 * Palette presets. Contrast for each pair is measured in DESIGN.md §2b.
 * Pick one in config/site.ts (theme.preset) and override tokens there if needed.
 */
import type { ThemePreset, ThemeTokens } from "@/types/site";

const shared = {
  success: "#2E7147",
  error: "#B3261E",
  veg: "#0F7A35",
  nonveg: "#8A3A12",
  /** A darkened WhatsApp green. White text is 5.33:1 (brand #25D366 fails AA). */
  whatsapp: "#1E7A4C",
} satisfies Partial<ThemeTokens>;

export const themePresets: Record<ThemePreset, ThemeTokens> = {
  /** A. Terracotta & Cream, the recommended default. */
  terracotta: {
    ...shared,
    bg: "#F7F1E8",
    surface: "#FFFBF5",
    surface2: "#EFE5D6",
    inverse: "#2B2118",
    onInverse: "#F7F1E8",
    text: "#2B2118",
    muted: "#6E5E50",
    primary: "#A84B23",
    primaryHover: "#8E3D1B",
    onPrimary: "#FFFFFF",
    accent: "#E3A83A",
    border: "#E2D5C3",
    inputBorder: "#8F7D6B",
  },
  /** B. Fresh Minimal, for clean specialty-coffee bars. */
  minimal: {
    ...shared,
    bg: "#FAFAF7",
    surface: "#FFFFFF",
    surface2: "#F1F2EE",
    inverse: "#1C1C1A",
    onInverse: "#FAFAF7",
    text: "#1C1C1A",
    muted: "#5F6360",
    primary: "#1F5C47",
    primaryHover: "#174836",
    onPrimary: "#FFFFFF",
    accent: "#F2B544",
    border: "#E4E5E0",
    inputBorder: "#8A8E89",
  },
  /** C. Dark Moody, for evening cafes and bars. */
  moody: {
    ...shared,
    success: "#6FBF8A",
    error: "#F2867D",
    veg: "#3DBE6B",
    nonveg: "#D9774A",
    bg: "#17120F",
    surface: "#221B16",
    surface2: "#2B221C",
    inverse: "#0E0B09",
    onInverse: "#F3EADF",
    text: "#F3EADF",
    muted: "#B5A595",
    primary: "#D9824A",
    primaryHover: "#E59A66",
    onPrimary: "#17120F",
    accent: "#C9A25F",
    border: "#3A2F27",
    inputBorder: "#6E6155",
  },
};
