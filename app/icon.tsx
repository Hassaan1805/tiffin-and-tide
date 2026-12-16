import { ImageResponse } from "next/og";

import { siteConfig } from "@/config/site";
import { getThemeTokens } from "@/lib/theme";

/* Favicon generated from config: the brand's first letter on the primary colour. Replace with app/icon.png for a real logo. */
export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
  const tokens = getThemeTokens();
  const letter = siteConfig.brand.shortName.trim().charAt(0).toUpperCase();
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: tokens.primary,
          color: tokens.onPrimary,
          fontSize: 44,
          fontWeight: 700,
          borderRadius: 14,
          fontFamily: "serif",
        }}
      >
        {letter}
      </div>
    ),
    size,
  );
}
