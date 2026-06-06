import { useState, useEffect } from 'react';
import { Container, Row, Col, Spinner, Alert } from 'react-bootstrap';
import MovieCard from '../components/movies/MovieCard';
import freeMovieService from '../services/freeMovieService';

const HomePage = () => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadMovies = async () => {
      try {
        setLoading(true);
        const data = await freeMovieService.getPopular();
        setMovies(data.results);
        setError(null);
      } catch (err) {
        setError('Erro ao carregar filmes. Tente novamente.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    
    loadMovies();
  }, []);

  if (loading) {
    return (
      <Container className="text-center py-5">
        <Spinner animation="border" variant="primary" />
        <p className="mt-3">Carregando filmes populares...</p>
      </Container>
    );
  }

  if (error) {
    return (
      <Container className="py-5">
        <Alert variant="danger" className="text-center">
          <Alert.Heading>Ops! Algo deu errado</Alert.Heading>
          <p>{error}</p>
        </Alert>
      </Container>
    );
  }

  return (
    <Container className="py-4">
      <h1 className="mb-4">
        🎬 Filmes Populares
        <small className="text-muted fs-6 ms-2">(via IMDb)</small>
      </h1>
      
      {movies.length === 0 ? (
        <p className="text-center text-muted">Nenhum filme encontrado.</p>
      ) : (
        <Row xs={1} sm={2} md={3} lg={4} xl={5} className="g-4">
          {movies.map(movie => (
            <Col key={movie['#IMDB_ID']}>
              <MovieCard movie={movie} />
            </Col>
          ))}
        </Row>
      )}
    </Container>
  );
};

export default HomePage;