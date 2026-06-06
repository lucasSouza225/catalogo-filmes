import { useState, useEffect, useCallback } from 'react';
import movieService from '../services/movieService';

export function useMovies(initialPage = 1) {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(initialPage);
  const [hasMore, setHasMore] = useState(true);

  const loadMovies = useCallback(async (pageNum) => {
    setLoading(true);
    setError(null);
    try {
      const data = await movieService.getPopular(pageNum);
      setMovies(prev => pageNum === 1 ? data.results : [...prev, ...data.results]);
      setHasMore(pageNum < data.total_pages);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadMovies(page);
  }, [page, loadMovies]);

  const loadMore = useCallback(() => {
    if (!loading && hasMore) {
      setPage(prev => prev + 1);
    }
  }, [loading, hasMore]);

  return { movies, loading, error, hasMore, loadMore };
}