import { Container, Row, Col, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { useFavorites } from '../contexts/FavoritesContext';
import MovieCard from '../components/movies/MovieCard';

const FavoritesPage = () => {
  const { favorites } = useFavorites();

  if (favorites.length === 0) {
    return (
      <Container className="py-5 text-center">
        <i className="bi bi-heart" style={{ fontSize: '5rem' }}></i>
        <h2 className="mt-3">Nenhum filme favorito ainda</h2>
        <p className="text-muted">Adicione seus filmes favoritos clicando no coração ❤️</p>
        <Link to="/">
          <Button variant="primary" size="lg" className="mt-3">
            <i className="bi bi-film me-2"></i>
            Explorar Filmes
          </Button>
        </Link>
      </Container>
    );
  }

  return (
    <Container className="py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1>
          <i className="bi bi-heart-fill text-danger me-2"></i>
          Meus Favoritos
        </h1>
        <Badge bg="danger" className="p-2">
          {favorites.length} filme{favorites.length !== 1 ? 's' : ''}
        </Badge>
      </div>
      
      <Row xs={1} sm={2} md={3} lg={4} xl={5} className="g-4">
        {favorites.map(movie => (
          <Col key={movie.id}>
            <MovieCard movie={movie} detailed />
          </Col>
        ))}
      </Row>
    </Container>
  );
};

// Import Badge
import { Badge } from 'react-bootstrap';

export default FavoritesPage;