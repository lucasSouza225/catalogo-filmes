import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Container, Row, Col, Form, Button, Spinner } from 'react-bootstrap';
import MovieCard from '../components/movies/MovieCard';
import freeMovieService from '../services/freeMovieService';

const SearchPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const [searchTerm, setSearchTerm] = useState(query);
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  useEffect(() => {
    if (query) {
      performSearch(query);
    }
  }, [query]);

  const performSearch = async (term) => {
    if (!term.trim()) return;
    
    setLoading(true);
    try {
      const data = await freeMovieService.searchMovies(term);
      setMovies(data.results);
      setSearched(true);
    } catch (error) {
      console.error('Erro na busca:', error);
      setMovies([]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      setSearchParams({ q: searchTerm });
      performSearch(searchTerm);
    }
  };

  return (
    <Container className="py-4">
      <h1 className="mb-3">Buscar Filmes</h1>
      <Form onSubmit={handleSubmit} className="mb-4">
        <div className="d-flex gap-2">
          <Form.Control
            type="search"
            placeholder="Digite o nome do filme... Ex: Spiderman, Matrix"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            size="lg"
          />
          <Button type="submit" variant="primary" size="lg">
            Buscar
          </Button>
        </div>
      </Form>

      {loading && (
        <div className="text-center py-5">
          <Spinner animation="border" variant="primary" />
          <p className="mt-3">Buscando filmes...</p>
        </div>
      )}

      {!loading && searched && (
        <>
          <p className="text-muted mb-4">
            {movies.length} resultado{movies.length !== 1 ? 's' : ''} encontrado{movies.length !== 1 ? 's' : ''}
          </p>
          
          {movies.length > 0 ? (
            <Row xs={1} sm={2} md={3} lg={4} xl={5} className="g-4">
              {movies.map(movie => (
                <Col key={movie['#IMDB_ID']}>
                  <MovieCard movie={movie} />
                </Col>
              ))}
            </Row>
          ) : (
            <div className="text-center py-5">
              <h3>Nenhum filme encontrado</h3>
              <p className="text-muted">Tente buscar por outro termo</p>
            </div>
          )}
        </>
      )}
    </Container>
  );
};

export default SearchPage;