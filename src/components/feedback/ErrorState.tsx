interface ErrorStateProps {
  message: string;
}

export function ErrorState({ message }: ErrorStateProps) {
  return (
    <p style={{ padding: "2rem 0", color: "var(--accent-color)" }}>
      خطا در بارگذاری: {message}
    </p>
  );
}
