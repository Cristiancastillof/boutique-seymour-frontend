import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Alert, Button, Card, Col, Container, Form, Row } from 'react-bootstrap'
import { useAppContext } from '../context/AppContext'

const Login = () => {
  const navigate = useNavigate()
  const { login } = useAppContext()

  const [form, setForm] = useState({
    email: '',
    password: ''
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

    if (!form.email || !form.password) {
      setError('Debes ingresar email y contraseña.')
      return
    }

    setSubmitting(true)

    try {
      await login(form.email, form.password)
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
        <Col lg={6} md={8}>
          <Card className="auth-card">
            <Card.Body>
              <h1>Iniciar sesión</h1>
              <p className="text-muted">
                Ingresa a tu cuenta para publicar vinos, guardar favoritos y revisar tu
                perfil.
              </p>

              {error && <Alert variant="danger">{error}</Alert>}

              <Form onSubmit={handleSubmit}>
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

                <Form.Group className="mb-4">
                  <Form.Label>Contraseña</Form.Label>
                  <Form.Control
                    type="password"
                    name="password"
                    placeholder="Ingresa tu contraseña"
                    value={form.password}
                    onChange={handleChange}
                    autoComplete="current-password"
                  />
                </Form.Group>

                <div className="d-flex gap-2 flex-wrap">
                  <Button type="submit" variant="primary" disabled={submitting}>
                    {submitting ? 'Ingresando...' : 'Ingresar'}
                  </Button>

                  <Button as={Link} to="/" variant="outline-secondary">
                    Volver
                  </Button>
                </div>
              </Form>

              <p className="mt-4 mb-0">
                ¿No tienes cuenta? <Link to="/register">Regístrate aquí</Link>
              </p>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  )
}

export default Login
