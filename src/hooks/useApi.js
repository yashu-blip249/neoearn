import { useState, useEffect } from 'react';

// Simple data-fetching hook
// Usage: const { data, loading, error, refetch } = useApi(() => api.tasks.list())
export function useApi(fetcher, deps = []) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  async function load() {
    setLoading(true);
    setError(null);
    try {
      const result = await fetcher();
      setData(result);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { load(); }, deps);

  return { data, loading, error, refetch: load };
}
