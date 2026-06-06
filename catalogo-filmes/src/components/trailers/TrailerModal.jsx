import { Modal } from 'react-bootstrap';
import PropTypes from 'prop-types';

const TrailerModal = ({ show, onHide, trailerKey }) => {
  if (!trailerKey) return null;

  return (
    <Modal show={show} onHide={onHide} size="lg" centered>
      <Modal.Header closeButton>
        <Modal.Title>Trailer</Modal.Title>
      </Modal.Header>
      <Modal.Body className="p-0">
        <div className="ratio ratio-16x9">
          <iframe
            src={`https://www.youtube.com/embed/${trailerKey}`}
            title="Trailer do filme"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      </Modal.Body>
    </Modal>
  );
};

TrailerModal.propTypes = {
  show: PropTypes.bool.isRequired,
  onHide: PropTypes.func.isRequired,
  trailerKey: PropTypes.string,
};

export default TrailerModal;