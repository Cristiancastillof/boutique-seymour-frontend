import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Alert, Button, Card, Col, Container, Form, Row } from 'react-bootstrap'
import { useAppContext } from '../context/AppContext'

const Register = () => {
  const navigate = useNavigate()
  const { register } = useAppContext()

  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'comprador'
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

    if (!form.name || !form.email || !form.password || !form.confirmPassword) {
      setError('Debes completar todos los campos.')
      return
    }

    if (form.password !== form.confirmPassword) {
      setError('Las contraseñas no coinciden.')
      return
    }

    setSubmitting(true)

    try {
      await register({
        name: form.name,
        email: form.email,
        password: form.password,
        role: form.role
      })
      navigate('/profile')
    } catch (error) {
      setError(error.message)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <Container className="auth-container">
      <Row className="justify-content-center">
        <Col lg={7} md={9}>
          <Card className="auth-card">
            <Card.Body>
              <h1>Crear cuenta</h1>
              <p className="text-muted">
                Regístrate para comprar vinos, guardar favoritos o publicar productos.
              </p>

              {error && <Alert variant="danger">{error}</Alert>}

              <Form onSubmit={handleSubmit}>
                <Form.Group className="mb-3">
                  <Form.Label>Nombre</Form.Label>
                  <Form.Control
                    type="text"
                    name="name"
                    placeholder="Tu nombre"
                    value={form.name}
                    onChange={handleChange}
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Email</Form.Label>
                  <Form.Control
                    type="email"
                    name="email"
                    placeholder="nombre@email.com"
                    value={form.email}
                    onChange={handleChange}
                    autoComplete="email"
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Contraseña</Form.Label>
                  <Form.Control
                    type="password"
                    name="password"
                    placeholder="Crea una contraseña"
                    value={form.password}
                    onChange={handleChange}
                    autoComplete="new-password"
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Confirmar contraseña</Form.Label>
                  <Form.Control
                    type="password"
                    name="confirmPassword"
                    placeholder="Repite tu contraseña"
                    value={form.confirmPassword}
                    onChange={handleChange}
                    autoComplete="new-password"
                  />
                </Form.Group>

                <Form.Group className="mb-4">
                  <Form.Label>Tipo de usuario</Form.Label>
                  <Form.Select name="role" value={form.role} onChange={handleChange}>
                    <option value="comprador">Comprador</option>
                    <option value="vendedor">Vendedor</option>
                  </Form.Select>
                </Form.Group>

                <div className="d-flex gap-2 flex-wrap">
                  <Button type="submit" variant="primary" disabled={submitting}>
                    {submitting ? 'Creando cuenta...' : 'Crear cuenta'}
                  </Button>

                  <Button as={Link} to="/" variant="outline-secondary">
                    Volver
                  </Button>
                </div>
              </Form>

              <p className="mt-4 mb-0">
                ¿Ya tienes cuenta? <Link to="/login">Inicia sesión</Link>
              </p>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  )
}

export default Register
