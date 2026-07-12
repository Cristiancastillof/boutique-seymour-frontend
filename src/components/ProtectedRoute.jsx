import { Navigate } from 'react-router-dom'
import { Container, Spinner } from 'react-bootstrap'
import { useAppContext } from '../context/AppContext'

const ProtectedRoute = ({ children }) => {
  const { user, authLoading } = useAppContext()

  if (authLoading) {
    return (
      <Container className="page-container text-center">
        <Spinner animation="border" role="status" />
        <p className="mt-3">Comprobando sesión...</p>
      </Container>
    )
  }

  if (!user) {
    return <Navigate to="/login" replace />
  }

  return children
}

export default ProtectedRoute
