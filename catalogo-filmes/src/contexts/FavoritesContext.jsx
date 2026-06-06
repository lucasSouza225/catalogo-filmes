import React, { createContext, useContext, useCallback, useMemo } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import PropTypes from 'prop-types';

const FavoritesContext = createContext();

export const useFavorites = () => {
  const context = useContext(FavoritesContext);
  if (!context) {
    throw new Error('useFavorites deve ser usado em FavoritesProvider');
  }
  return context;
};

export const FavoritesProvider = ({ children }) => {
  const [favorites, setFavorites] = useLocalStorage('favorites', []);

  const addFavorite = useCallback((movie) => {
    setFavorites(prev => {
      if (prev.some(fav => fav.id === movie.id)) return prev;
      return [...prev, movie];
    });
  }, [setFavorites]);

  const removeFavorite = useCallback((movieId) => {
    setFavorites(prev => prev.filter(movie => movie.id !== movieId));
  }, [setFavorites]);

  const isFavorite = useCallback((movieId) => {
    return favorites.some(movie => movie.id === movieId);
  }, [favorites]);

  const value = useMemo(() => ({
    favorites,
    addFavorite,
    removeFavorite,
    isFavorite,
    totalFavorites: favorites.length,
  }), [favorites, addFavorite, removeFavorite, isFavorite]);

  return (
    <FavoritesContext.Provider value={value}>
      {children}
    </FavoritesContext.Provider>
  );
};

FavoritesProvider.propTypes = {
  children: PropTypes.node.isRequired,
};