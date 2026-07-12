import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Alert, Button, Card, Col, Container, Form, Row } from 'react-bootstrap'
import { useAppContext } from '../context/AppContext'

const CreateWine = () => {
  const navigate = useNavigate()
  const { createWine } = useAppContext()

  const [form, setForm] = useState({
    name: '',
    type: 'Tinto',
    grape: '',
    country: '',
    region: '',
    year: '',
    price: '',
    stock: '',
    image_url: '',
    description: ''
  })
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((current) => ({
      ...current,
      [name]: value
    }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')

    const hasEmptyFields = Object.values(form).some((value) => !value)

    if (hasEmptyFields) {
      setError('Debes completar todos los campos para crear la publicación.')
      return
    }

    setSubmitting(true)

    try {
      const newWine = await createWine(form)
      navigate(`/wines/${newWine.id}`)
    } catch (error) {
      setError(error.message)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <Container className="page-container">
      <div className="page-header">
        <span className="eyebrow text-wine">Área privada</span>
        <h1>Crear publicación</h1>
        <p>Publica un vino dentro del marketplace Boutique Seymour.</p>
      </div>

      <Row className="justify-content-center">
        <Col lg={9}>
          <Card className="auth-card">
            <Card.Body>
              {error && <Alert variant="danger">{error}</Alert>}

              <Form onSubmit={handleSubmit}>
                <Row>
                  <Col md={8}>
                    <Form.Group className="mb-3">
                      <Form.Label>Nombre del vino</Form.Label>
                      <Form.Control
                        type="text"
                        name="name"
                        placeholder="Ej: Seymour Cabernet Sauvignon"
                        value={form.name}
                        onChange={handleChange}
                      />
                    </Form.Group>
                  </Col>

                  <Col md={4}>
                    <Form.Group className="mb-3">
                      <Form.Label>Tipo</Form.Label>
                      <Form.Select name="type" value={form.type} onChange={handleChange}>
                        <option value="Tinto">Tinto</option>
                        <option value="Blanco">Blanco</option>
                        <option value="Rosé">Rosé</option>
                        <option value="Espumante">Espumante</option>
                      </Form.Select>
                    </Form.Group>
                  </Col>
                </Row>

                <Row>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Cepa</Form.Label>
                      <Form.Control
                        type="text"
                        name="grape"
                        placeholder="Ej: Pinot Noir"
                        value={form.grape}
                        onChange={handleChange}
                      />
                    </Form.Group>
                  </Col>

                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>País</Form.Label>
                      <Form.Control
                        type="text"
                        name="country"
                        placeholder="Ej: Australia"
                        value={form.country}
                        onChange={handleChange}
                      />
                    </Form.Group>
                  </Col>
                </Row>

                <Row>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Región</Form.Label>
                      <Form.Control
                        type="text"
                        name="region"
                        placeholder="Ej: Victoria"
                        value={form.region}
                        onChange={handleChange}
                      />
                    </Form.Group>
                  </Col>

                  <Col md={3}>
                    <Form.Group className="mb-3">
                      <Form.Label>Año</Form.Label>
                      <Form.Control
                        type="number"
                        name="year"
                        placeholder="2022"
                        value={form.year}
                        onChange={handleChange}
                        min="1900"
                        max="2100"
                      />
                    </Form.Group>
                  </Col>

                  <Col md={3}>
                    <Form.Group className="mb-3">
                      <Form.Label>Stock</Form.Label>
                      <Form.Control
                        type="number"
                        name="stock"
                        placeholder="10"
                        value={form.stock}
                        onChange={handleChange}
                        min="0"
                      />
                    </Form.Group>
                  </Col>
                </Row>

                <Row>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Precio</Form.Label>
                      <Form.Control
                        type="number"
                        name="price"
                        placeholder="18990"
                        value={form.price}
                        onChange={handleChange}
                        min="1"
                      />
                    </Form.Group>
                  </Col>

                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>URL de imagen</Form.Label>
                      <Form.Control
                        type="url"
                        name="image_url"
                        placeholder="https://..."
                        value={form.image_url}
                        onChange={handleChange}
                      />
                    </Form.Group>
                  </Col>
                </Row>

                <Form.Group className="mb-4">
                  <Form.Label>Descripción</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={5}
                    name="description"
                    placeholder="Describe el vino, sus aromas, estilo y ocasión recomendada."
                    value={form.description}
                    onChange={handleChange}
                  />
                </Form.Group>

                <Button type="submit" variant="primary" disabled={submitting}>
                  {submitting ? 'Publicando...' : 'Publicar vino'}
                </Button>
              </Form>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  )
}

export default CreateWine
