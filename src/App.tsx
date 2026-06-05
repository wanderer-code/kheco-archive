import { useMemo } from "react";
import { useContent } from "./hooks/useContent";
import { useFilter } from "./hooks/useFilter";
import { buildFilterOptions } from "./utils/buildFilterOptions";
import { Container } from "./components/layout/Container";
import { Header } from "./components/layout/Header";
import { FilterBar } from "./components/filter/FilterBar";
import { ContentList } from "./components/content/ContentList";
import { LoadingState } from "./components/feedback/LoadingState";
import { ErrorState } from "./components/feedback/ErrorState";

export default function App() {
  const { data, loading, error } = useContent();
  const { selected, toggle, clear, filtered } = useFilter(data);

  const options = useMemo(() => buildFilterOptions(data), [data]);

  return (
    <Container>
      <Header />
      {loading && <LoadingState />}
      {error && <ErrorState message={error} />}
      {!loading && !error && (
        <>
          <FilterBar
            options={options}
            selected={selected}
            onToggle={toggle}
            onClear={clear}
          />
          <ContentList records={filtered} />
        </>
      )}
    </Container>
  );
}
