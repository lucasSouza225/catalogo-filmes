import { useState } from 'react';
import { Card, Button, Badge, OverlayTrigger, Tooltip } from 'react-bootstrap';
import { StarFill, Heart, HeartFill } from 'react-bootstrap-icons';
import { useNavigate } from 'react-router-dom';
import { useFavorites } from '../../contexts/FavoritesContext';
import movieService from '../../services/movieService';
import PropTypes from 'prop-types';
import RatingStars from '../common/RatingStars';

const MovieCard = ({ movie, detailed = false }) => {
  const navigate = useNavigate();
  const { isFavorite, addFavorite, removeFavorite } = useFavorites();
  const [imageError, setImageError] = useState(false);
  
  const favorite = isFavorite(movie.id);
  const posterUrl = imageError 
    ? 'https://via.placeholder.com/300x450?text=Sem+Imagem'
    : movieService.getImageUrl(movie.poster_path, 'w300');

  const handleFavoriteClick = (e) => {
    e.stopPropagation();
    if (favorite) {
      removeFavorite(movie.id);
    } else {
      addFavorite(movie);
    }
  };

  const handleCardClick = () => {
    navigate(`/movie/${movie.id}`);
  };

  return (
    <Card className="h-100 shadow-sm hover-shadow cursor-pointer" onClick={handleCardClick}>
      <div className="position-relative">
        <Card.Img 
          variant="top" 
          src={posterUrl}
          onError={() => setImageError(true)}
          style={{ height: '450px', objectFit: 'cover' }}
        />
        <OverlayTrigger placement="top" overlay={<Tooltip>{favorite ? 'Remover dos favoritos' : 'Adicionar aos favoritos'}</Tooltip>}>
          <Button
            variant={favorite ? 'danger' : 'light'}
            className="position-absolute top-0 end-0 m-2 rounded-circle p-2"
            onClick={handleFavoriteClick}
            style={{ width: '40px', height: '40px' }}
          >
            {favorite ? <HeartFill size={20} /> : <Heart size={20} />}
          </Button>
        </OverlayTrigger>
      </div>
      
      <Card.Body>
        <Card.Title className="text-truncate">{movie.title}</Card.Title>
        
        <div className="d-flex justify-content-between align-items-center mb-2">
          <RatingStars rating={movie.vote_average} size={16} />
          <Badge bg="secondary">{movie.release_date?.split('-')[0] || 'N/A'}</Badge>
        </div>
        
        {detailed && (
          <>
            <Card.Text className="small text-muted">
              {movie.overview?.slice(0, 150)}...
            </Card.Text>
            <div className="d-flex gap-2 flex-wrap">
              {movie.genres?.slice(0, 3).map(genre => (
                <Badge key={genre.id} bg="info" pill>
                  {genre.name}
                </Badge>
              ))}
            </div>
          </>
        )}
      </Card.Body>
      
      <Card.Footer className="bg-transparent">
        <small className="text-muted d-flex align-items-center gap-2">
          <StarFill className="text-warning" size={16} />
          {movie.vote_average?.toFixed(1)}/10 ({movie.vote_count} votos)
        </small>
      </Card.Footer>
    </Card>
  );
};

MovieCard.propTypes = {
  movie: PropTypes.shape({
    id: PropTypes.number.isRequired,
    title: PropTypes.string.isRequired,
    poster_path: PropTypes.string,
    vote_average: PropTypes.number,
    vote_count: PropTypes.number,
    release_date: PropTypes.string,
    overview: PropTypes.string,
    genres: PropTypes.array,
  }).isRequired,
  detailed: PropTypes.bool,
};

export default MovieCard;