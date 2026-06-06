import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Container, Row, Col, Button, Badge, Tabs, Tab } from 'react-bootstrap';
import movieService from '../services/movieService';
import LoadingSpinner from '../components/common/LoadingSpinner';
import ErrorMessage from '../components/common/ErrorMessage';
import MovieCard from '../components/movies/MovieCard';
import TrailerModal from '../components/trailers/TrailerModal';

const MovieDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [movie, setMovie] = useState(null);
  const [videos, setVideos] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [similar, setSimilar] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showTrailer, setShowTrailer] = useState(false);

  useEffect(() => {
    const loadMovieData = async () => {
      setLoading(true);
      setError(null);
      try {
        const [movieData, videosData, reviewsData, similarData] = await Promise.all([
          movieService.getMovieDetails(id),
          movieService.getMovieVideos(id),
          movieService.getMovieReviews(id),
          movieService.getSimilarMovies(id),
        ]);
        
        setMovie(movieData);
        setVideos(videosData);
        setReviews(reviewsData.results);
        setSimilar(similarData.slice(0, 8));
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    loadMovieData();
  }, [id]);

  const renderStars = (rating) => {
    const stars = [];
    const normalizedRating = Math.round((rating / 10) * 5);
    
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <i 
          key={i} 
          className={`bi ${i <= normalizedRating ? 'bi-star-fill text-warning' : 'bi-star text-secondary'}`}
          style={{ fontSize: '1.2rem' }}
        />
      );
    }
    return stars;
  };

  if (loading) return <LoadingSpinner message="Carregando detalhes do filme..." />;
  if (error) return <ErrorMessage message={error} onRetry={() => window.location.reload()} />;
  if (!movie) return <ErrorMessage message="Filme não encontrado" />;

  const trailer = videos.find(video => video.type === 'Trailer' && video.site === 'YouTube');
  const backgroundImage = movieService.getImageUrl(movie.backdrop_path, 'original');

  return (
    <>
      <div 
        className="position-relative text-white"
        style={{
          backgroundImage: `linear-gradient(to bottom, rgba(0,0,0,0.7), rgba(0,0,0,0.9)), url(${backgroundImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          padding: '80px 0 50px',
        }}
      >
        <Container>
          <Button 
            variant="outline-light" 
            onClick={() => navigate(-1)}
            className="mb-4"
          >
            <i className="bi bi-arrow-left me-2"></i> Voltar
          </Button>
          
          <Row>
            <Col md={3}>
              <img 
                src={movieService.getImageUrl(movie.poster_path, 'w500')}
                alt={movie.title}
                className="img-fluid rounded shadow-lg"
              />
            </Col>
            <Col md={9}>
              <h1 className="display-4 fw-bold mb-3">{movie.title}</h1>
              {movie.tagline && <h5 className="text-muted mb-3">{movie.tagline}</h5>}
              
              <div className="d-flex gap-3 mb-4 flex-wrap">
                <Badge bg="primary" className="d-flex align-items-center gap-1 p-2">
                  <i className="bi bi-calendar"></i> {new Date(movie.release_date).getFullYear()}
                </Badge>
                <Badge bg="secondary" className="d-flex align-items-center gap-1 p-2">
                  <i className="bi bi-clock"></i> {movie.runtime} min
                </Badge>
                <div className="d-flex align-items-center gap-2">
                  {renderStars(movie.vote_average)}
                  <span className="ms-2">({movie.vote_count} votos)</span>
                </div>
              </div>
              
              <div className="mb-4">
                {movie.genres?.map(genre => (
                  <Badge key={genre.id} bg="info" className="me-2 p-2">
                    {genre.name}
                  </Badge>
                ))}
              </div>
              
              <div className="mb-4">
                <h4>Sinopse</h4>
                <p className="lead">{movie.overview}</p>
              </div>
              
              {trailer && (
                <Button 
                  variant="danger" 
                  size="lg"
                  onClick={() => setShowTrailer(true)}
                  className="d-flex align-items-center gap-2"
                >
                  <i className="bi bi-play-fill"></i> Assistir Trailer
                </Button>
              )}
            </Col>
          </Row>
        </Container>
      </div>
      
      <Container className="py-5">
        <Tabs defaultActiveKey="reviews" className="mb-4" fill>
          <Tab eventKey="reviews" title={`Avaliações (${reviews.length})`}>
            {reviews.length > 0 ? (
              reviews.map(review => (
                <div key={review.id} className="border-bottom pb-3 mb-3">
                  <div className="d-flex align-items-center gap-2 mb-2">
                    <strong>{review.author}</strong>
                    <div className="d-flex gap-1">
                      {renderStars(review.author_details.rating * 2 || 10)}
                    </div>
                  </div>
                  <p className="text-muted">{review.content}</p>
                  <small className="text-secondary">
                    {new Date(review.created_at).toLocaleDateString('pt-BR')}
                  </small>
                </div>
              ))
            ) : (
              <p className="text-center text-muted py-4">
                <i className="bi bi-chat-dots" style={{ fontSize: '3rem' }}></i>
                <br />
                Nenhuma avaliação disponível para este filme
              </p>
            )}
          </Tab>
          
          <Tab eventKey="similar" title="Filmes Similares">
            {similar.length > 0 ? (
              <Row xs={1} sm={2} md={3} lg={4} className="g-4">
                {similar.map(similarMovie => (
                  <Col key={similarMovie.id}>
                    <MovieCard movie={similarMovie} />
                  </Col>
                ))}
              </Row>
            ) : (
              <p className="text-center text-muted py-4">
                <i className="bi bi-film" style={{ fontSize: '3rem' }}></i>
                <br />
                Nenhum filme similar encontrado
              </p>
            )}
          </Tab>
        </Tabs>
      </Container>
      
      <TrailerModal 
        show={showTrailer} 
        onHide={() => setShowTrailer(false)}
        trailerKey={trailer?.key}
      />
    </>
  );
};

export default MovieDetailPage;