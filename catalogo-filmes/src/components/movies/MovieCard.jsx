import { Card, Button, Badge } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { useFavorites } from '../../contexts/FavoritesContext';
import freeMovieService from '../../services/freeMovieService';

const MovieCard = ({ movie }) => {
  const navigate = useNavigate();
  const { isFavorite, addFavorite, removeFavorite } = useFavorites();
  
  // Adaptando os campos para o formato da nova API
  const movieId = movie['#IMDB_ID'];
  const title = movie['#TITLE'];
  const year = movie['#YEAR'];
  const poster = movie['#IMG_POSTER'];
  const rank = movie['#RANK'];
  const actors = movie['#ACTORS'];
  
  const favorite = isFavorite(movieId);
  const posterUrl = freeMovieService.getPosterUrl(poster);

  const handleCardClick = () => {
    navigate(`/movie/${movieId.replace('tt', '')}`);
  };

  return (
    <Card className="h-100 shadow-sm hover-shadow cursor-pointer" onClick={handleCardClick}>
      <Card.Img 
        variant="top" 
        src={posterUrl}
        style={{ height: '400px', objectFit: 'cover' }}
        onError={(e) => {
          e.target.src = 'https://via.placeholder.com/300x450?text=Imagem+Indisponível';
        }}
      />
      <Card.Body>
        <Card.Title className="text-truncate">{title}</Card.Title>
        <div className="d-flex justify-content-between align-items-center mb-2">
          <Badge bg="secondary">{year}</Badge>
          {rank && <Badge bg="warning" text="dark">⭐ #{rank}</Badge>}
        </div>
        {actors && (
          <small className="text-muted d-block text-truncate">
            {actors.split(',')[0]}...
          </small>
        )}
      </Card.Body>
      <Button
        variant={favorite ? 'danger' : 'outline-danger'}
        onClick={(e) => {
          e.stopPropagation();
          favorite ? removeFavorite(movieId) : addFavorite(movie);
        }}
      >
        {favorite ? '❤️ Favorito' : '🤍 Adicionar aos Favoritos'}
      </Button>
    </Card>
  );
};

export default MovieCard;