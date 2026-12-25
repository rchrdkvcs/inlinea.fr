import { PUBLIC_GOOGLE_ADS_CONVERSION, PUBLIC_GOOGLE_TAG_ID } from "astro:env/client";

/** Build-time settings. GitHub passes an undefined variable as an empty string, hence the `||`. */
export const integrations = {
  /** Google tag ID: "AW-…" (Ads) or "G-…" (Analytics). Loaded only after consent. */
  googleTagId: PUBLIC_GOOGLE_TAG_ID || null,
  /** Google Ads conversion, "AW-…/label", sent when a visitor clicks an e-mail or phone link. */
  googleAdsConversion: PUBLIC_GOOGLE_ADS_CONVERSION || null,
};
