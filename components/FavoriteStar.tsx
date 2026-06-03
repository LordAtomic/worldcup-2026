'use client';

import { Star } from 'lucide-react';
import { useFavorites } from '@/lib/favorites';

export default function FavoriteStar({ teamId, size = 16 }: { teamId: string; size?: number }) {
  const { isFavorite, toggle } = useFavorites();
  const fav = isFavorite(teamId);

  return (
    <button
      onClick={(e) => { e.preventDefault(); e.stopPropagation(); toggle(teamId); }}
      className="transition-transform hover:scale-125 active:scale-95"
      aria-label={fav ? 'Remove favorite' : 'Add favorite'}
      title={fav ? 'Remove from favorites' : 'Add to favorites'}
    >
      <Star
        size={size}
        fill={fav ? 'var(--gold)' : 'none'}
        stroke={fav ? 'var(--gold)' : 'var(--muted)'}
      />
    </button>
  );
}
