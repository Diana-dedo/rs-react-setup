import { useEffect, useState } from 'react';

interface FetchState<T> {
  key: string;
  data: T | null;
  error: string | null;
}

export function useAsyncFetch<T>(key: string, fetcher: (signal: AbortSignal) => Promise<T>) {
  const [state, setState] = useState<FetchState<T>>({
    key: '',
    data: null,
    error: null,
  });

  useEffect(() => {
    const controller = new AbortController();

    fetcher(controller.signal)
      .then((data) => {
        setState({ key, data, error: null });
      })
      .catch((err: unknown) => {
        if (err instanceof Error && err.name === 'AbortError') return;
        setState({
          key,
          data: null,
          error: err instanceof Error ? err.message : 'Request failed',
        });
      });

    return () => {
      controller.abort();
    };
  }, [key, fetcher]);

  const isLoading = state.key !== key;
  return {
    data: isLoading ? null : state.data,
    error: isLoading ? null : state.error,
    isLoading,
  };
}
