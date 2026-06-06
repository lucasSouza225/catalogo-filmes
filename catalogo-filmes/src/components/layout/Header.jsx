import { useState } from 'react';
import { Navbar, Nav, Container, Form, FormControl, Button, Badge } from 'react-bootstrap';
import { Film, Heart, Search } from 'react-bootstrap-icons';
import { Link, useNavigate } from 'react-router-dom';
import { useFavorites } from '../../contexts/FavoritesContext';
import { useDebounce } from '../../hooks/useDebounce';
import { useEffect } from 'react';

const Header = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const debouncedSearchTerm = useDebounce(searchTerm, 500);
  const navigate = useNavigate();
  const { totalFavorites } = useFavorites();

  useEffect(() => {
    if (debouncedSearchTerm) {
      navigate(`/search?q=${encodeURIComponent(debouncedSearchTerm)}`);
    }
  }, [debouncedSearchTerm, navigate]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchTerm)}`);
    }
  };

  return (
    <Navbar bg="dark" variant="dark" expand="lg" sticky="top">
      <Container>
        <Navbar.Brand as={Link} to="/" className="d-flex align-items-center gap-2">
          <Film size={28} />
          <span className="fw-bold">MovieCatalog</span>
        </Navbar.Brand>
        
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link as={Link} to="/">Início</Nav.Link>
            <Nav.Link as={Link} to="/popular">Populares</Nav.Link>
            <Nav.Link as={Link} to="/favorites" className="position-relative">
              Favoritos
              {totalFavorites > 0 && (
                <Badge pill bg="danger" className="position-absolute top-0 start-100 translate-middle">
                  {totalFavorites}
                </Badge>
              )}
            </Nav.Link>
          </Nav>
          
          <Form onSubmit={handleSearch} className="d-flex">
            <FormControl
              type="search"
              placeholder="Buscar filmes..."
              className="me-2"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{ minWidth: '250px' }}
            />
            <Button type="submit" variant="outline-light">
              <Search />
            </Button>
          </Form>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default Header;