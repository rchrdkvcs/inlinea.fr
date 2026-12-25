import { getProjects, projectsHref } from "./projects";

export interface Link {
  name: string;
  href: string;
}

/** Page about custom work: source code handed over, hosting as an option. */
export const customHref = "/sur-mesure/";

/** Links to the studio pages. "Réalisations" appears once a project is published. */
export async function getStudioLinks(): Promise<Link[]> {
  const hasProjects = (await getProjects()).length > 0;
  return [
    { name: "Sur mesure", href: customHref },
    ...(hasProjects ? [{ name: "Réalisations", href: projectsHref }] : []),
    { name: "Notre approche", href: "/#approche" },
    { name: "Le studio", href: "/studio/" },
  ];
}
