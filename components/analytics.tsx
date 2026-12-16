"use client";

import Script from "next/script";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";

const STORAGE_KEY = "analytics-consent";
type Consent = "granted" | "denied" | null;

/**
 * Optional analytics with consent. Renders nothing unless
 * NEXT_PUBLIC_ANALYTICS_SRC is set (e.g. Plausible or Umami's script URL).
 * The script loads only after the visitor accepts; the choice is remembered.
 */
export function Analytics() {
  const src = process.env.NEXT_PUBLIC_ANALYTICS_SRC;
  const domain = process.env.NEXT_PUBLIC_ANALYTICS_DOMAIN;
  const [consent, setConsent] = useState<Consent | "loading">("loading");

  useEffect(() => {
    try {
      setConsent((window.localStorage.getItem(STORAGE_KEY) as Consent) ?? null);
    } catch {
      setConsent(null);
    }
  }, []);

  if (!src || consent === "loading") return null;

  const choose = (value: "granted" | "denied") => {
    try {
      window.localStorage.setItem(STORAGE_KEY, value);
    } catch {
      // Storage blocked: honour the choice for this visit only.
    }
    setConsent(value);
  };

  return (
    <>
      {consent === "granted" && <Script src={src} data-domain={domain} strategy="afterInteractive" />}
      {consent === null && (
        <div
          role="region"
          aria-label="Analytics consent"
          data-print-hide
          className="fixed inset-x-3 bottom-[calc(4.75rem+env(safe-area-inset-bottom))] z-40 rounded-lg bg-surface p-4 text-text shadow-lg md:bottom-6 md:left-6 md:right-auto md:max-w-sm"
        >
          <p className="text-small">
            We'd like to count visits with privacy-friendly analytics (no ads, no tracking across sites). Okay?{" "}
            <a href="/privacy" className="link">
              Privacy policy
            </a>
          </p>
          <div className="mt-3 flex gap-2">
            <Button size="sm" onClick={() => choose("granted")}>
              Allow
            </Button>
            <Button size="sm" variant="secondary" onClick={() => choose("denied")}>
              No thanks
            </Button>
          </div>
        </div>
      )}
    </>
  );
}
