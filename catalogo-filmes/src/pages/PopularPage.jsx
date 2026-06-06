import { Container, Row, Col } from 'react-bootstrap';
import MovieCard from '../components/movies/MovieCard';
import LoadingSpinner from '../components/common/LoadingSpinner';
import ErrorMessage from '../components/common/ErrorMessage';
import { useMovies } from '../hooks/useMovies';
import { useState, useEffect } from 'react';

const PopularPage = () => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);
  const { loadMovies } = useMovies();

  useEffect(() => {
    const fetchMovies = async () => {
      setLoading(true);
      try {
        const data = await loadMovies(page);
        setMovies(data.results);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchMovies();
  }, [page, loadMovies]);

  if (loading) {
    return <LoadingSpinner message="Carregando filmes populares..." />;
  }

  if (error) {
    return <ErrorMessage message={error} />;
  }

  return (
    <Container className="py-4">
      <h1 className="mb-4">
        <i className="bi bi-fire text-warning me-2"></i>
        Filmes Populares
      </h1>
      
      <Row xs={1} sm={2} md={3} lg={4} xl={5} className="g-4">
        {movies.map(movie => (
          <Col key={movie.id}>
            <MovieCard movie={movie} />
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default PopularPage;