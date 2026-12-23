import type { APIRoute } from "astro";
import { absoluteUrl } from "../config/site";
import { serviceHref, services } from "../data/services";
import { customHref } from "../lib/navigation";
import { getProjects, projectHref, projectsHref } from "../lib/projects";

export const GET: APIRoute = async () => {
  const projects = (await getProjects()).filter((project) => !project.data.draft);
  const paths = [
    "/",
    ...services.map((service) => serviceHref(service.slug)),
    customHref,
    ...(projects.length ? [projectsHref, ...projects.map(projectHref)] : []),
    "/studio/",
    "/contact/",
  ];
  const urls = paths.map((path) => `<url><loc>${absoluteUrl(path)}</loc></url>`).join("");
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`,
    { headers: { "Content-Type": "application/xml; charset=utf-8" } },
  );
};
