import { PUBLIC_FORM_ENDPOINT, PUBLIC_GOOGLE_ADS_CONVERSION, PUBLIC_GOOGLE_TAG_ID } from "astro:env/client";

/** Build-time settings. GitHub passes an undefined variable as an empty string, hence the `||`. */
export const integrations = {
  /** Endpoint accepting a JSON POST (Formspree or equivalent). Without it, the form prepares an e-mail. */
  formEndpoint: PUBLIC_FORM_ENDPOINT || null,
  /** Google tag ID: "AW-…" (Ads) or "G-…" (Analytics). Loaded only after consent. */
  googleTagId: PUBLIC_GOOGLE_TAG_ID || null,
  /** Google Ads conversion, "AW-…/label", sent when a form is submitted. */
  googleAdsConversion: PUBLIC_GOOGLE_ADS_CONVERSION || null,
};
