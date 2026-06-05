import styles from "./Header.module.css";
import { Container } from "./Container";

export function Header() {
  return (
    <header className={styles.header}>
      <Container>
        <h1 className={styles.title}>آرشیو مطالب</h1>
      </Container>
    </header>
  );
}
