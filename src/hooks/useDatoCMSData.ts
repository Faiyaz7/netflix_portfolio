import { useEffect, useState } from 'react';

interface DatoCMSDataState<T> {
  data: T | null;
  error: string | null;
  loading: boolean;
}

export function useDatoCMSData<T>(load: () => Promise<T>): DatoCMSDataState<T> {
  const [data, setData] = useState<T | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    load()
      .then((result) => {
        if (active) setData(result);
      })
      .catch((cause: unknown) => {
        if (active) {
          setError(cause instanceof Error ? cause.message : 'Unknown DatoCMS error');
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [load]);

  return { data, error, loading };
}
