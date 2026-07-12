import { useState } from 'react'
import { Card, Button, Badge, Alert } from 'react-bootstrap'
import { Link } from 'react-router-dom'

const WineCard = ({ wine, onAddFavorite, showFavoriteButton = true }) => {
  const [feedback, setFeedback] = useState('')
  const [saving, setSaving] = useState(false)

  const handleFavorite = async () => {
    setFeedback('')
    setSaving(true)

    try {
      await onAddFavorite(wine)
      setFeedback('Vino guardado en favoritos.')
    } catch (error) {
      setFeedback(error.message)
    } finally {
      setSaving(false)
    }
  }

  return (
    <Card className="wine-card h-100">
      <Card.Img
        variant="top"
        src={wine.image}
        alt={wine.name}
        className="wine-card-img"
      />

      <Card.Body className="d-flex flex-column">
        <div className="d-flex justify-content-between align-items-start mb-2">
          <Badge bg="dark">{wine.type}</Badge>
          <span className="wine-price">
            ${Number(wine.price).toLocaleString('es-CL')}
          </span>
        </div>

        <Card.Title>{wine.name}</Card.Title>

        <Card.Text className="text-muted small">
          {wine.grape} · {wine.region} · {wine.year}
        </Card.Text>

        <Card.Text>{wine.description.slice(0, 90)}...</Card.Text>

        {feedback && (
          <Alert
            variant={feedback.includes('guardado') ? 'success' : 'warning'}
            className="py-2 small"
          >
            {feedback}
          </Alert>
        )}

        <div className="mt-auto d-flex gap-2">
          <Button
            as={Link}
            to={`/wines/${wine.id}`}
            variant="primary"
            className="flex-fill"
          >
            Ver detalle
          </Button>

          {showFavoriteButton && (
            <Button
              variant="outline-danger"
              onClick={handleFavorite}
              disabled={saving}
              aria-label={`Agregar ${wine.name} a favoritos`}
            >
              {saving ? '...' : '♥'}
            </Button>
          )}
        </div>
      </Card.Body>
    </Card>
  )
}

export default WineCard
