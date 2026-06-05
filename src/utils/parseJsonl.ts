export function parseJsonl<T>(text: string): T[] {
  return text
    .split("\n")
    .filter((line) => line.trim() !== "")
    .map((line) => {
      try {
        return JSON.parse(line) as T;
      } catch (e) {
        console.error("Error parsing JSONL line:", line, e);
        return null;
      }
    })
    .filter((item): item is T => item !== null);
}
