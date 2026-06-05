import type { ContentRecord, RawJsonlRow } from "../types/content";
import { parseJsonl } from "../utils/parseJsonl";

export async function fetchContent(): Promise<ContentRecord[]> {
  const response = await fetch("/data/content.jsonl");
  if (!response.ok) throw new Error("Failed to fetch data");

  const text = await response.text();
  const rawData = parseJsonl<RawJsonlRow>(text);

  return rawData.map((row) => ({
    name: row.name || "نامشخص",
    position: row.position || "",
    date: row.date || "",
    title: row.title || "",
    overtitle: row.rootitr || "",
    lead: row.lead || "",
    link: row.link || "#",
  }));
}
