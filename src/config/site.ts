/** Single source of truth for contact details and legal identity. */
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
    address: "One Microsoft Place, South County Business Park, Leopardstown, Dublin 18, D18 P521, Irlande",
    phone: null as string | null,
  },
};

/** Full address of a path on the site. */
export const absoluteUrl = (path: string) => new URL(path, site.url).href;
