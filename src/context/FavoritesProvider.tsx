import { useState, type ReactNode } from 'react';
import { FavoritesContext } from './FavoritesContext';

export function FavoritesProvider({ children }: { children: ReactNode }) {
  const [favoriteIds, setFavoriteIds] = useState<string[]>([]);

  function addFavorite(id: string) {
    setFavoriteIds((prev) => prev.includes(id) ? prev : [...prev, id]);
  }

  function removeFavorite(id: string) {
    setFavoriteIds((prev) => prev.filter((item) => item !== id));
  }

  return (
    <FavoritesContext.Provider value={{ favoriteIds, addFavorite, removeFavorite }}>
      {children}
    </FavoritesContext.Provider>
  );
}
