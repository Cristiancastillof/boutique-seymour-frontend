import { useMemo, useState } from 'react'
import { Col, Container, Form, Row } from 'react-bootstrap'
import WineCard from '../components/WineCard'
import { useAppContext } from '../context/AppContext'

const Wines = () => {
  const { wines, addFavorite, loading } = useAppContext()

  const [search, setSearch] = useState('')
  const [typeFilter, setTypeFilter] = useState('Todos')
  const [order, setOrder] = useState('default')

  const filteredWines = useMemo(() => {
    let result = wines.filter((wine) => {
      const matchesSearch =
        wine.name.toLowerCase().includes(search.toLowerCase()) ||
        wine.grape.toLowerCase().includes(search.toLowerCase()) ||
        wine.region.toLowerCase().includes(search.toLowerCase())

      const matchesType = typeFilter === 'Todos' || wine.type === typeFilter

      return matchesSearch && matchesType
    })

    if (order === 'price-asc') {
      result = [...result].sort((a, b) => a.price - b.price)
    }

    if (order === 'price-desc') {
      result = [...result].sort((a, b) => b.price - a.price)
    }

    if (order === 'year-desc') {
      result = [...result].sort((a, b) => b.year - a.year)
    }

    return result
  }, [wines, search, typeFilter, order])

  if (loading) {
    return (
      <Container className="page-container">
        <p>Cargando vinos...</p>
      </Container>
    )
  }

  return (
    <Container className="page-container">
      <div className="page-header">
        <span className="eyebrow text-wine">Tienda</span>
        <h1>Galería de vinos</h1>
        <p>
          Explora publicaciones disponibles y encuentra vinos por cepa, región, precio o
          estilo.
        </p>
      </div>

      <Row className="g-3 mb-4">
        <Col lg={6}>
          <Form.Control
            type="text"
            placeholder="Buscar por nombre, cepa o región"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </Col>

        <Col lg={3}>
          <Form.Select
            value={typeFilter}
            onChange={(event) => setTypeFilter(event.target.value)}
          >
            <option value="Todos">Todos los tipos</option>
            <option value="Tinto">Tintos</option>
            <option value="Blanco">Blancos</option>
            <option value="Espumante">Espumantes</option>
            <option value="Rosé">Rosé</option>
          </Form.Select>
        </Col>

        <Col lg={3}>
          <Form.Select value={order} onChange={(event) => setOrder(event.target.value)}>
            <option value="default">Ordenar por</option>
            <option value="price-asc">Precio menor a mayor</option>
            <option value="price-desc">Precio mayor a menor</option>
            <option value="year-desc">Año más reciente</option>
          </Form.Select>
        </Col>
      </Row>

      <Row className="g-4">
        {filteredWines.map((wine) => (
          <Col lg={4} md={6} key={wine.id}>
            <WineCard wine={wine} onAddFavorite={addFavorite} />
          </Col>
        ))}
      </Row>

      {filteredWines.length === 0 && (
        <div className="empty-state">
          <h3>No encontramos vinos</h3>
          <p>Prueba con otro nombre, cepa, región o categoría.</p>
        </div>
      )}
    </Container>
  )
}

export default Wines