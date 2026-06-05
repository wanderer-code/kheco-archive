import type { ContentRecord } from "../types/content";

export interface FilterOption {
  value: string; // unique key (the name itself)
  label: string; // displayed name
  count: number; // number of posts
}

export function buildFilterOptions(records: ContentRecord[]): FilterOption[] {
  const map = new Map<string, number>();

  for (const r of records) {
    map.set(r.name, (map.get(r.name) ?? 0) + 1);
  }

  return Array.from(map.entries())
    .map(([name, count]) => ({ value: name, label: name, count }))
    .sort((a, b) => a.label.localeCompare(b.label, "fa"));
}
