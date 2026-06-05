import { useEffect, useRef, useState } from "react";
import type { FilterOption } from "../../utils/buildFilterOptions";
import styles from "./NameMultiSelect.module.css";

interface NameMultiSelectProps {
  options: FilterOption[];
  selected: string[];
  onToggle: (value: string) => void;
}

export function NameMultiSelect({
  options,
  selected,
  onToggle,
}: NameMultiSelectProps) {
  const [open, setOpen] = useState<boolean>(false);
  const [query, setQuery] = useState<string>("");
  const containerRef = useRef<HTMLDivElement>(null);

  const selectedSet = new Set(selected);

  useEffect(() => {
    if (!open) return;

    function handleClickOutside(event: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    }
    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [open]);

  const normalizedQuery = query.trim().toLowerCase();
  const visibleOptions = normalizedQuery
    ? options.filter((option) =>
        option.label.toLowerCase().includes(normalizedQuery),
      )
    : options;

  const triggerLabel =
    selected.length > 0
      ? `${selected.length} نام انتخاب شده`
      : "فیلتر بر اساس نام";

  return (
    <div className={styles.wrapper} ref={containerRef}>
      <button
        type="button"
        className={styles.trigger}
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-haspopup="listbox"
      >
        <span>{triggerLabel}</span>
        <span className={styles.arrow} aria-hidden="true">
          ▾
        </span>
      </button>

      {open && (
        <div
          className={styles.panel}
          role="listbox"
          aria-multiselectable="true"
        >
          <input
            type="text"
            className={styles.search}
            placeholder="جستجوی نام…"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            autoFocus
          />
          <ul className={styles.list}>
            {visibleOptions.length === 0 && (
              <li className={styles.empty}>نامی یافت نشد</li>
            )}
            {visibleOptions.map((option) => {
              const isActive = selectedSet.has(option.value);
              return (
                <li key={option.value}>
                  <label className={styles.item}>
                    <input
                      type="checkbox"
                      checked={isActive}
                      onChange={() => onToggle(option.value)}
                    />
                    <span className={styles.name}>{option.label}</span>
                    <span className={styles.count}>{option.count}</span>
                  </label>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </div>
  );
}
