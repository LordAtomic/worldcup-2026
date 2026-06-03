'use client';

import { useState, useEffect, useCallback } from 'react';

const KEY = 'wc26_favorites';

export function getFavorites(): string[] {
  if (typeof window === 'undefined') return [];
  try { return JSON.parse(localStorage.getItem(KEY) ?? '[]'); } catch { return []; }
}

export function setFavorites(ids: string[]) {
  localStorage.setItem(KEY, JSON.stringify(ids));
}

export function useFavorites() {
  const [favorites, setFavState] = useState<string[]>([]);

  useEffect(() => { setFavState(getFavorites()); }, []);

  const toggle = useCallback((teamId: string) => {
    setFavState(prev => {
      const next = prev.includes(teamId)
        ? prev.filter(id => id !== teamId)
        : [...prev, teamId];
      setFavorites(next);
      return next;
    });
  }, []);

  const isFavorite = useCallback((teamId: string) => favorites.includes(teamId), [favorites]);

  return { favorites, toggle, isFavorite };
}
