/** Single source of truth for contact details, legal identity and tracking. */
export const site = {
  name: "Inlinea",
  url: "https://inlinea.fr",
  email: "contact@inlinea.fr",
  /** Shown in the footer, contact block and structured data once filled in. Format: "+33 6 12 34 56 78". */
  phone: null as string | null,
  city: "Rennes",
  region: "Bretagne",
  /** Public profiles (LinkedIn, Malt, Google Business Profile…), used as `sameAs` in structured data. */
  profiles: [] as string[],
};

/** Required on /mentions-legales/. Any null value is rendered as "À compléter". */
export const legal = {
  owner: "Richard Kovacs" as string | null,
  status: "Entrepreneur individuel (EI)" as string | null,
  siret: null as string | null,
  register: null as string | null,
  address: null as string | null,
  vat: null as string | null,
  host: {
    name: "Microsoft Ireland Operations Limited (Azure Static Web Apps)",
    address:
      "One Microsoft Place, South County Business Park, Leopardstown, Dublin 18, D18 P521, Irlande",
    phone: null as string | null,
  },
};

/** Build-time settings. Everything is optional: the site works without any of them. */
export const integrations = {
  /** Endpoint accepting a JSON POST (Formspree or equivalent). Without it, the form prepares an e-mail. */
  formEndpoint: (import.meta.env.PUBLIC_FORM_ENDPOINT as string | undefined) || null,
  /** Google tag ID: "AW-…" (Ads) or "G-…" (Analytics). Loaded only after consent. */
  googleTagId: (import.meta.env.PUBLIC_GOOGLE_TAG_ID as string | undefined) || null,
  /** Google Ads conversion, "AW-…/label", sent when a form is submitted. */
  googleAdsConversion:
    (import.meta.env.PUBLIC_GOOGLE_ADS_CONVERSION as string | undefined) || null,
};
