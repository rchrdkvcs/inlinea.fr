import type { APIRoute } from "astro";
import { site } from "../config/site";
import { serviceHref, services } from "../data/services";
import { getProjects } from "../lib/projects";

export const GET: APIRoute = async () => {
  const projects = (await getProjects()).filter((project) => !project.data.draft);
  const paths = [
    "/",
    ...services.map((service) => serviceHref(service.slug)),
    ...(projects.length ? ["/realisations/", ...projects.map((project) => `/realisations/${project.id}/`)] : []),
    "/studio/",
    "/contact/",
  ];
  const urls = paths.map((path) => `<url><loc>${new URL(path, site.url)}</loc></url>`).join("");
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`,
    { headers: { "Content-Type": "application/xml; charset=utf-8" } },
  );
};
