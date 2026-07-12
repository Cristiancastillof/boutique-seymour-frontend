import { Link } from 'react-router-dom'
import { Badge, Button, Card, Col, Container, Row } from 'react-bootstrap'
import { useAppContext } from '../context/AppContext'

const Profile = () => {
  const { user, wines, favorites, orders, logout } = useAppContext()

  const myWines = wines.filter((wine) => wine.seller_id === user?.id)

  return (
    <Container className="page-container">
      <div className="page-header">
        <span className="eyebrow text-wine">Área privada</span>
        <h1>Mi perfil</h1>
        <p>Administra tu información, publicaciones, favoritos y órdenes.</p>
      </div>

      <Row className="g-4">
        <Col lg={4}>
          <Card className="profile-card">
            <Card.Body>
              <div className="profile-avatar">
                {user?.name?.charAt(0).toUpperCase()}
              </div>

              <h3>{user?.name}</h3>
              <p className="text-muted mb-1">{user?.email}</p>

              <Badge bg="dark" className="mb-4">
                {user?.role}
              </Badge>

              <div className="d-grid gap-2">
                <Button as={Link} to="/create-wine" variant="primary">
                  Crear publicación
                </Button>

                <Button as={Link} to="/favorites" variant="outline-danger">
                  Ver favoritos
                </Button>

                <Button variant="outline-secondary" onClick={logout}>
                  Cerrar sesión
                </Button>
              </div>
            </Card.Body>
          </Card>
        </Col>

        <Col lg={8}>
          <Row className="g-4">
            <Col md={4}>
              <Card className="stats-card">
                <Card.Body>
                  <h4>{myWines.length}</h4>
                  <p>Mis publicaciones</p>
                </Card.Body>
              </Card>
            </Col>

            <Col md={4}>
              <Card className="stats-card">
                <Card.Body>
                  <h4>{favorites.length}</h4>
                  <p>Favoritos guardados</p>
                </Card.Body>
              </Card>
            </Col>

            <Col md={4}>
              <Card className="stats-card">
                <Card.Body>
                  <h4>{orders.length}</h4>
                  <p>Órdenes realizadas</p>
                </Card.Body>
              </Card>
            </Col>
          </Row>

          <Card className="mt-4">
            <Card.Body>
              <h3>Mis publicaciones</h3>

              {myWines.length === 0 ? (
                <p className="text-muted">
                  Aún no has creado publicaciones.
                </p>
              ) : (
                myWines.map((wine) => (
                  <div className="profile-list-item" key={wine.id}>
                    <div>
                      <strong>{wine.name}</strong>
                      <p className="mb-0 text-muted">
                        {wine.type} · {wine.region} · $
                        {Number(wine.price).toLocaleString('es-CL')}
                      </p>
                    </div>

                    <Button
                      as={Link}
                      to={`/wines/${wine.id}`}
                      size="sm"
                      variant="outline-primary"
                    >
                      Ver
                    </Button>
                  </div>
                ))
              )}
            </Card.Body>
          </Card>

          <Card className="mt-4">
            <Card.Body>
              <h3>Mis órdenes</h3>

              {orders.length === 0 ? (
                <p className="text-muted">Todavía no has realizado compras.</p>
              ) : (
                orders.map((order) => (
                  <div className="profile-list-item" key={order.id}>
                    <div>
                      <strong>Orden #{order.id}</strong>
                      <p className="mb-0 text-muted">
                        {order.status} · ${Number(order.total).toLocaleString('es-CL')}
                      </p>
                    </div>
                    <Badge bg="dark">{order.items?.length || 0} producto(s)</Badge>
                  </div>
                ))
              )}
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  )
}

export default Profile
