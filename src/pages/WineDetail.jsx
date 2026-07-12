import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Badge, Button, Col, Container, Row, Alert } from 'react-bootstrap'
import { useAppContext } from '../context/AppContext'

const WineDetail = () => {
  const { id } = useParams()
  const { wines, addFavorite, buyWine, user, loading } = useAppContext()
  const [feedback, setFeedback] = useState('')
  const [busy, setBusy] = useState(false)

  const wine = wines.find((item) => item.id === Number(id))

  if (loading) {
    return (
      <Container className="page-container">
        <p>Cargando publicación...</p>
      </Container>
    )
  }

  if (!wine) {
    return (
      <Container className="page-container">
        <Alert variant="warning">La publicación solicitada no existe.</Alert>
        <Button as={Link} to="/wines" variant="primary">
          Volver a la tienda
        </Button>
      </Container>
    )
  }

  const runAction = async (action, successMessage) => {
    setFeedback('')
    setBusy(true)

    try {
      await action()
      setFeedback(successMessage)
    } catch (error) {
      setFeedback(error.message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <Container className="page-container">
      <Row className="g-5 align-items-start">
        <Col lg={6}>
          <img src={wine.image} alt={wine.name} className="detail-image" />
        </Col>

        <Col lg={6}>
          <Badge bg="dark" className="mb-3">
            {wine.type}
          </Badge>

          <h1>{wine.name}</h1>

          <p className="detail-price">
            ${Number(wine.price).toLocaleString('es-CL')}
          </p>

          <div className="detail-list">
            <p><strong>Cepa:</strong> {wine.grape}</p>
            <p><strong>País:</strong> {wine.country}</p>
            <p><strong>Región:</strong> {wine.region}</p>
            <p><strong>Año:</strong> {wine.year}</p>
            <p><strong>Stock disponible:</strong> {wine.stock} unidades</p>
            <p><strong>Vendedor:</strong> {wine.seller}</p>
          </div>

          <p className="mt-4">{wine.description}</p>

          {feedback && (
            <Alert
              variant={
                feedback.includes('correctamente') || feedback.includes('guardado')
                  ? 'success'
                  : 'warning'
              }
              className="mt-4"
            >
              {feedback}
            </Alert>
          )}

          <div className="d-flex gap-2 flex-wrap mt-4">
            {user ? (
              <>
                <Button
                  variant="primary"
                  disabled={busy || wine.stock < 1}
                  onClick={() =>
                    runAction(
                      () => buyWine(wine.id, 1),
                      'Orden creada correctamente.'
                    )
                  }
                >
                  Comprar
                </Button>

                <Button
                  variant="outline-danger"
                  disabled={busy}
                  onClick={() =>
                    runAction(
                      () => addFavorite(wine),
                      'Vino guardado en favoritos.'
                    )
                  }
                >
                  Agregar a favoritos
                </Button>
              </>
            ) : (
              <Button as={Link} to="/login" variant="primary">
                Inicia sesión para comprar
              </Button>
            )}

            <Button as={Link} to="/wines" variant="outline-secondary">
              Volver
            </Button>
          </div>
        </Col>
      </Row>
    </Container>
  )
}

export default WineDetail
