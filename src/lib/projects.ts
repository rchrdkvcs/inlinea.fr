import { PUBLIC_SHOW_DRAFTS } from "astro:env/client";
import { getCollection, type CollectionEntry } from "astro:content";

export type Project = CollectionEntry<"projets">;

export const projectsHref = "/realisations/";
export const projectHref = (project: Project) => `${projectsHref}${project.id}/`;

/** Projects visible in the current build, in display order. */
export async function getProjects() {
  const showDrafts = import.meta.env.DEV || PUBLIC_SHOW_DRAFTS;
  const projects = await getCollection("projets", ({ data }) => showDrafts || !data.draft);
  return projects.sort((a, b) => a.data.order - b.data.order);
}
