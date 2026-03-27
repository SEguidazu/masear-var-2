import { useEffect, useState } from "react";
import { fetchElectoralData } from "@/services/electoralDataService";
import type { ApiResponse } from "@/types/electoral";

interface UseElectoralDataResult {
  data: ApiResponse | null;
  loading: boolean;
  error: string | null;
}

export function useElectoralData(): UseElectoralDataResult {
  const [data, setData] = useState<ApiResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    setLoading(true);
    setError(null);

    fetchElectoralData()
      .then((result) => {
        if (!cancelled) {
          setData(result);
          setLoading(false);
        }
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : "Error desconocido");
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, []);

  return { data, loading, error };
}
