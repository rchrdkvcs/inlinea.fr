const KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "gclid", "wbraid", "gbraid"];

/** Campaign parameters of the current address. Nothing is stored on the visitor's device. */
export const getCampaign = () =>
  Object.fromEntries([...new URLSearchParams(location.search)].filter(([key]) => KEYS.includes(key)));

/** Passes the campaign on to the other pages of the site, so that it reaches the form wherever it is filled in. */
export function carryCampaign() {
  const campaign = Object.entries(getCampaign());
  if (campaign.length === 0) return;
  document.querySelectorAll<HTMLAnchorElement>('a[href^="/"]').forEach((link) => {
    const url = new URL(link.href);
    campaign.forEach(([key, value]) => url.searchParams.set(key, value));
    link.href = url.href;
  });
}
