import { Container, Row, Col } from 'react-bootstrap';
import MovieCard from '../components/movies/MovieCard';
import LoadingSpinner from '../components/common/LoadingSpinner';
import ErrorMessage from '../components/common/ErrorMessage';
import { useMovies } from '../hooks/useMovies';
import InfiniteScroll from 'react-infinite-scroll-component';

const HomePage = () => {
  const { movies, loading, error, hasMore, loadMore } = useMovies();

  if (loading && movies.length === 0) {
    return <LoadingSpinner message="Carregando filmes..." />;
  }

  if (error) {
    return <ErrorMessage message={error} onRetry={loadMore} />;
  }

  return (
    <Container className="py-4">
      <h1 className="mb-4">Filmes Populares</h1>
      
      <InfiniteScroll
        dataLength={movies.length}
        next={loadMore}
        hasMore={hasMore}
        loader={<LoadingSpinner message="Carregando mais filmes..." />}
        endMessage={
          <p className="text-center text-muted mt-4">
            🎬 Você já viu todos os filmes disponíveis!
          </p>
        }
      >
        <Row xs={1} sm={2} md={3} lg={4} xl={5} className="g-4">
          {movies.map(movie => (
            <Col key={movie.id}>
              <MovieCard movie={movie} />
            </Col>
          ))}
        </Row>
      </InfiniteScroll>
    </Container>
  );
};

export default HomePage;