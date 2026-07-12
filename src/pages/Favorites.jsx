import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Alert, Button, Col, Container, Row } from 'react-bootstrap'
import WineCard from '../components/WineCard'
import { useAppContext } from '../context/AppContext'

const Favorites = () => {
  const { favorites, removeFavorite } = useAppContext()
  const [error, setError] = useState('')

  const handleRemove = async (wineId) => {
    setError('')

    try {
      await removeFavorite(wineId)
    } catch (error) {
      setError(error.message)
    }
  }

  return (
    <Container className="page-container">
      <div className="page-header">
        <span className="eyebrow text-wine">Área privada</span>
        <h1>Mis favoritos</h1>
        <p>Revisa los vinos que guardaste para ver más tarde.</p>
      </div>

      {error && <Alert variant="danger">{error}</Alert>}

      {favorites.length === 0 ? (
        <div className="empty-state">
          <h3>No tienes favoritos todavía</h3>
          <p>Explora la tienda y guarda los vinos que más te interesen.</p>

          <Button as={Link} to="/wines" variant="primary">
            Explorar vinos
          </Button>
        </div>
      ) : (
        <Row className="g-4">
          {favorites.map((wine) => (
            <Col lg={4} md={6} key={wine.id}>
              <div className="position-relative">
                <WineCard
                  wine={wine}
                  onAddFavorite={() => {}}
                  showFavoriteButton={false}
                />

                <Button
                  variant="danger"
                  size="sm"
                  className="remove-favorite-btn"
                  onClick={() => handleRemove(wine.id)}
                >
                  Quitar favorito
                </Button>
              </div>
            </Col>
          ))}
        </Row>
      )}
    </Container>
  )
}

export default Favorites
