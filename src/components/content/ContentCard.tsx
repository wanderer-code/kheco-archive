import type { ContentRecord } from "../../types/content";
import styles from "./ContentCard.module.css";

interface ContentCardProps {
  record: ContentRecord;
}

export function ContentCard({ record }: ContentCardProps) {
  return (
    <article className={styles.card}>
      <a
        className={styles.link}
        href={record.link}
        target="_blank"
        rel="noopener noreferrer"
      >
        {record.overtitle && (
          <p className={styles.overtitle}>{record.overtitle}</p>
        )}
        <h2 className={styles.title}>{record.title}</h2>
        {record.lead && <p className={styles.lead}>{record.lead}</p>}
        <div className={styles.meta}>
          <span className={styles.name}>{record.name}</span>
          {record.position && (
            <span className={styles.position}>{record.position}</span>
          )}
          {record.date && <span className={styles.date}>{record.date}</span>}
        </div>
      </a>
    </article>
  );
}
