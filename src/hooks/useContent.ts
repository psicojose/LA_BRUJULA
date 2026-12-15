import { useState, useEffect, useCallback } from 'react';
import type { ContentManifest, Category, CardData } from '../types';

const CONTENT_URL = '/content.json';

export function useContent() {
  const [manifest, setManifest] = useState<ContentManifest | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchContent = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await fetch(CONTENT_URL, { cache: 'no-cache' });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json() as ContentManifest;
      setManifest(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error desconocido');
      console.error('Error cargando contenido:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchContent();
  }, [fetchContent]);

  const refresh = useCallback(() => {
    fetchContent();
  }, [fetchContent]);

  return {
    categories: manifest?.categories ?? [],
    cards: manifest?.cards ?? [],
    loading,
    error,
    refresh,
    version: manifest?.version,
    generatedAt: manifest?.generatedAt,
  };
}