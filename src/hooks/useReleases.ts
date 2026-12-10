import {useCallback, useEffect, useState} from 'react';
import type {ReleasesApiResponse} from '../types/nova';

interface UseReleasesResult {
  data: ReleasesApiResponse | null;
  loading: boolean;
  error: string | null;
  refresh: () => Promise<void>;
}

export function useReleases(): UseReleasesResult {
  const [data, setData] = useState<ReleasesApiResponse | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async (force = false) => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(force ? '/api/releases?refresh=1' : '/api/releases');
      if (!response.ok) {
        throw new Error(`Unable to fetch release metadata (HTTP ${response.status}).`);
      }
      const json = (await response.json()) as ReleasesApiResponse;
      setData(json);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Unable to reach the release service right now.'
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load(false);
  }, [load]);

  const refresh = useCallback(async () => {
    await load(true);
  }, [load]);

  return {data, loading, error, refresh};
}

export function formatBytes(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return 'Unknown size';
  const units = ['B', 'KB', 'MB', 'GB'];
  let value = bytes;
  let unitIndex = 0;
  while (value >= 1024 && unitIndex < units.length - 1) {
    value /= 1024;
    unitIndex += 1;
  }
  return `${value.toFixed(unitIndex === 0 ? 0 : 1)} ${units[unitIndex]}`;
}

export function formatReleaseDate(iso: string | null): string {
  if (!iso) return 'Date unavailable';
  const parsed = new Date(iso);
  if (Number.isNaN(parsed.getTime())) return 'Date unavailable';
  return parsed.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}
