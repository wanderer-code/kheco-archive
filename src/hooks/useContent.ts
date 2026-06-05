import { useEffect, useState } from "react";
import type { ContentRecord } from "../types/content";
import { fetchContent } from "../data/loadContent";

interface State {
  data: ContentRecord[];
  loading: boolean;
  error: string | null;
}

export function useContent(): State {
  const [state, setState] = useState<State>({
    data: [],
    loading: true,
    error: null,
  });

  useEffect(() => {
    let active = true;
    fetchContent()
      .then((data) => {
        if (active) setState({ data, loading: false, error: null });
      })
      .catch((err) => {
        if (active) setState({ data: [], loading: false, error: err.message });
      });
    return () => {
      active = false;
    };
  }, []);

  return state;
}
