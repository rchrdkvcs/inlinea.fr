import { getCollection } from "astro:content";

const showDrafts = import.meta.env.DEV || import.meta.env.PUBLIC_SHOW_DRAFTS === "true";

/** Projects visible in the current build, in display order. */
export async function getProjects() {
  const projects = await getCollection("projets", ({ data }) => showDrafts || !data.draft);
  return projects.sort((a, b) => a.data.order - b.data.order);
}
