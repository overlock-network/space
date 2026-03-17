import type { Template } from "@/data/types";

export function filterTemplates(
  templates: Template[],
  filters: {
    search?: string;
    category?: string;
    stack?: string;
    difficulty?: string;
    deploymentType?: string;
    verifiedOnly?: boolean;
  }
): Template[] {
  return templates.filter((t) => {
    if (filters.search) {
      const q = filters.search.toLowerCase();
      const match =
        t.title.toLowerCase().includes(q) ||
        t.shortDescription.toLowerCase().includes(q) ||
        t.tags.some((tag) => tag.toLowerCase().includes(q)) ||
        t.stack.some((s) => s.toLowerCase().includes(q));
      if (!match) return false;
    }
    if (filters.category && t.category.toLowerCase() !== filters.category.toLowerCase()) return false;
    if (filters.stack && !t.stack.some((s) => s.toLowerCase() === filters.stack!.toLowerCase())) return false;
    if (filters.difficulty && t.difficulty !== filters.difficulty) return false;
    if (filters.deploymentType && t.deploymentType !== filters.deploymentType) return false;
    if (filters.verifiedOnly && !t.verified) return false;
    return true;
  });
}

export type SortOption = "trending" | "newest" | "most-used" | "fastest-setup";

export function sortTemplates(templates: Template[], sort: SortOption): Template[] {
  const sorted = [...templates];
  switch (sort) {
    case "trending":
      return sorted.sort((a, b) => (b.trending ? 1 : 0) - (a.trending ? 1 : 0) || b.downloads - a.downloads);
    case "newest":
      return sorted.sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime());
    case "most-used":
      return sorted.sort((a, b) => b.downloads - a.downloads);
    case "fastest-setup":
      return sorted.sort((a, b) => parseSetupTime(a.estimatedSetupTime) - parseSetupTime(b.estimatedSetupTime));
    default:
      return sorted;
  }
}

function parseSetupTime(time: string): number {
  const match = time.match(/(\d+)/);
  return match ? parseInt(match[1], 10) : 999;
}

export function getUniqueCategories(templates: Template[]): string[] {
  return [...new Set(templates.map((t) => t.category))].sort();
}

export function getUniqueStacks(templates: Template[]): string[] {
  return [...new Set(templates.flatMap((t) => t.stack))].sort();
}

export function getUniqueDifficulties(): string[] {
  return ["Beginner", "Intermediate", "Advanced"];
}

export function getUniqueDeploymentTypes(): string[] {
  return ["Local", "Remote", "Hybrid", "Cloud"];
}
