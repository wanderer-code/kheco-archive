import type { ContentRecord } from "../../types/content";
import { ContentCard } from "./ContentCard";
import { EmptyState } from "../feedback/EmptyState";
import styles from "./ContentList.module.css";

interface ContentListProps {
  records: ContentRecord[];
}

export function ContentList({ records }: ContentListProps) {
  if (records.length === 0) {
    return <EmptyState />;
  }

  return (
    <div className={styles.list}>
      {records.map((record) => (
        <ContentCard key={`${record.link}-${record.name}`} record={record} />
      ))}
    </div>
  );
}
