import { Link, NavLink } from 'react-router-dom'
import { Container, Nav, Navbar as BootstrapNavbar, Button } from 'react-bootstrap'
import { useAppContext } from '../context/AppContext'

const Navbar = () => {
  const { user, logout } = useAppContext()

  return (
    <BootstrapNavbar expand="lg" className="custom-navbar" variant="dark">
      <Container>
        <BootstrapNavbar.Brand as={Link} to="/" className="brand">
          Boutique Seymour
        </BootstrapNavbar.Brand>

        <BootstrapNavbar.Toggle aria-controls="main-navbar" />

        <BootstrapNavbar.Collapse id="main-navbar">
          <Nav className="ms-auto align-items-lg-center gap-lg-2">
            <Nav.Link as={NavLink} to="/">
              Inicio
            </Nav.Link>

            <Nav.Link as={NavLink} to="/wines">
              Tienda
            </Nav.Link>

            {user && (
              <>
                <Nav.Link as={NavLink} to="/create-wine">
                  Crear publicación
                </Nav.Link>

                <Nav.Link as={NavLink} to="/favorites">
                  Favoritos
                </Nav.Link>

                <Nav.Link as={NavLink} to="/profile">
                  Mi perfil
                </Nav.Link>

                <Button variant="outline-light" size="sm" onClick={logout}>
                  Cerrar sesión
                </Button>
              </>
            )}

            {!user && (
              <>
                <Nav.Link as={NavLink} to="/login">
                  Login
                </Nav.Link>

                <Button as={Link} to="/register" variant="light" size="sm">
                  Registro
                </Button>
              </>
            )}
          </Nav>
        </BootstrapNavbar.Collapse>
      </Container>
    </BootstrapNavbar>
  )
}

export default Navbar