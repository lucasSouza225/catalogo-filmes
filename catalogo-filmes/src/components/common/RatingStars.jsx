import { useState } from 'react';
import { Star as StarFill } from 'react-bootstrap-icons';
import PropTypes from 'prop-types';

const RatingStars = ({ rating, maxRating = 10, size = 20, interactive = false, onRate }) => {
  const [hoverRating, setHoverRating] = useState(0);
  const normalizedRating = (rating / maxRating) * 5;
  
  const renderStar = (index) => {
    const starValue = index + 1;
    const isFilled = hoverRating 
      ? starValue <= hoverRating 
      : starValue <= Math.round(normalizedRating);
    
    return (
      <StarFill
        key={index}
        size={size}
        className={`${isFilled ? 'text-warning' : 'text-secondary'} ${interactive ? 'cursor-pointer' : ''}`}
        onClick={() => interactive && onRate?.(starValue)}
        onMouseEnter={() => interactive && setHoverRating(starValue)}
        onMouseLeave={() => interactive && setHoverRating(0)}
        style={{ transition: 'all 0.2s' }}
      />
    );
  };

  return (
    <div className="d-flex gap-1 align-items-center">
      {[...Array(5)].map((_, i) => renderStar(i))}
      {!interactive && (
        <span className="ms-2 text-muted">
          {rating.toFixed(1)}/{maxRating}
        </span>
      )}
    </div>
  );
};

RatingStars.propTypes = {
  rating: PropTypes.number.isRequired,
  maxRating: PropTypes.number,
  size: PropTypes.number,
  interactive: PropTypes.bool,
  onRate: PropTypes.func,
};

export default RatingStars;