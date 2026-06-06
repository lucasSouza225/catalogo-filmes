import { Alert, Button } from 'react-bootstrap';
import PropTypes from 'prop-types';

const ErrorMessage = ({ message, onRetry }) => {
  return (
    <Alert variant="danger" className="text-center">
      <Alert.Heading>Ops! Algo deu errado</Alert.Heading>
      <p>{message}</p>
      {onRetry && (
        <Button onClick={onRetry} variant="outline-danger">
          Tentar novamente
        </Button>
      )}
    </Alert>
  );
};

ErrorMessage.propTypes = {
  message: PropTypes.string.isRequired,
  onRetry: PropTypes.func,
};

export default ErrorMessage;