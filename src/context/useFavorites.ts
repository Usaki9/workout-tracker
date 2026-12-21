import { useContext } from 'react';
import { FavoritesContext } from './FavoritesContext';

export function useFavorites() {
  const value = useContext(FavoritesContext);
  if (!value) throw new Error('useFavorites вызывается внутри FavoritesProvider');
  return value;
}
