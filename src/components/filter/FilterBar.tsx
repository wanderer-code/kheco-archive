import type { FilterOption } from "../../utils/buildFilterOptions";
import { NameMultiSelect } from "./NameMultiSelect";
import styles from "./FilterBar.module.css";

interface FilterBarProps {
  options: FilterOption[];
  selected: string[];
  onToggle: (value: string) => void;
  onClear: () => void;
}

export function FilterBar({
  options,
  selected,
  onToggle,
  onClear,
}: FilterBarProps) {
  const hasSelection = selected.length > 0;

  return (
    <section className={styles.bar} aria-label="نوار ابزار فیلتر">
      <NameMultiSelect
        options={options}
        selected={selected}
        onToggle={onToggle}
      />
      {hasSelection && (
        <button type="button" className={styles.clear} onClick={onClear}>
          پاک کردن فیلتر
        </button>
      )}
    </section>
  );
}
