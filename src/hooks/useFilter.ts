import { useMemo, useState } from "react";
import type { ContentRecord } from "../types/content";

export function useFilter(records: ContentRecord[]) {
  const [selected, setSelected] = useState<string[]>([]);

  const toggle = (name: string) => {
    setSelected((prev: any) =>
      prev.includes(name)
        ? prev.filter((n: any) => n !== name)
        : [...prev, name],
    );
  };

  const clear = () => setSelected([]);

  const filtered = useMemo(() => {
    if (selected.length === 0) return records;
    const set = new Set(selected);
    return records.filter((r) => set.has(r.name));
  }, [records, selected]);

  return { selected, toggle, clear, filtered };
}
