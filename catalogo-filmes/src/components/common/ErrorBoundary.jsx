import React from 'react';
import { Container, Alert, Button } from 'react-bootstrap';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('Error caught by boundary:', error, errorInfo);
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null });
    window.location.href = '/';
  };

  render() {
    if (this.state.hasError) {
      return (
        <Container className="py-5">
          <Alert variant="danger" className="text-center">
            <Alert.Heading>
              <i className="bi bi-exclamation-triangle-fill me-2"></i>
              Algo deu errado!
            </Alert.Heading>
            <p>Desculpe, ocorreu um erro ao carregar esta página.</p>
            <hr />
            <div className="d-flex justify-content-center gap-3">
              <Button variant="danger" onClick={this.handleReset}>
                <i className="bi bi-arrow-repeat me-2"></i>
                Recarregar Página
              </Button>
              <Button variant="secondary" onClick={() => window.location.href = '/'}>
                <i className="bi bi-house me-2"></i>
                Voltar ao Início
              </Button>
            </div>
            {process.env.NODE_ENV === 'development' && (
              <pre className="mt-3 text-start small">
                {this.state.error && this.state.error.toString()}
              </pre>
            )}
          </Alert>
        </Container>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;