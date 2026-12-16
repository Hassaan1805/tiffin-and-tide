import { ImageResponse } from "next/og";

import { siteConfig } from "@/config/site";
import { getThemeTokens } from "@/lib/theme";

/* Home-screen icon for iPhone ("Add to Home Screen"). Replace with app/apple-icon.png for a real logo. */
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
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
          fontSize: 120,
          fontWeight: 700,
          fontFamily: "serif",
        }}
      >
        {letter}
      </div>
    ),
    size,
  );
}
