import type { Locale, Project } from "@/types";
import { formatFullDate } from "@/lib/i18n";
import type { Scene } from "@/components/ui/project-scene";
import type { FilterItem } from "@/components/ui/project-filter";

// Couleurs des panneaux des dépôts (les projets phares gardent les leurs).
const PANEL_COLORS: [string, string][] = [
  ["#1c3fda", "#5b7cff"],
  ["#1530b0", "#3d5cf0"],
  ["#1c3fda", "#8aa0ff"],
  ["#1530b0", "#5b7cff"],
  ["#2444d6", "#7a93ff"],
  ["#1c3fda", "#3d5cf0"],
];

function toScene(project: Project, index: number, locale: Locale): Scene {
  return {
    key: project.name,
    title: project.name,
    tagline: project.customDescription?.[locale] ?? project.description ?? undefined,
    kind: project.language ?? undefined,
    chips: [project.language, ...project.topics].filter(Boolean).slice(0, 4) as string[],
    href: project.url,
    colors: PANEL_COLORS[index % PANEL_COLORS.length],
    featured: project.featured,
    stars: project.stars,
    updated: formatFullDate(project.updatedAt, locale),
    demo: project.demo ?? undefined,
  };
}

// Dépôts GitHub -> éléments de la liste filtrable, mis en forme côté serveur.
export function toFilterItems(projects: Project[], locale: Locale): FilterItem[] {
  return projects.map((project, i) => ({
    name: project.name,
    language: project.language,
    featured: project.featured,
    updatedAt: project.updatedAt,
    scene: toScene(project, i, locale),
  }));
}
