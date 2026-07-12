import { Link } from 'react-router-dom'
import { Button, Card, Col, Container, Row } from 'react-bootstrap'
import WineCard from '../components/WineCard'
import { useAppContext } from '../context/AppContext'

const Home = () => {
  const { wines, addFavorite, loading } = useAppContext()
  const featuredWines = wines.slice(0, 3)

  if (loading) {
    return (
      <Container className="page-container">
        <p>Cargando vinos...</p>
      </Container>
    )
  }

  return (
    <>
      <section className="hero-section">
        <Container>
          <Row className="align-items-center min-vh-75">
            <Col lg={7}>
              <span className="eyebrow">Marketplace de vinos</span>

              <h1 className="hero-title">
                Descubre vinos seleccionados en Boutique Seymour
              </h1>

              <p className="hero-description">
                Compra vinos tintos, blancos, espumantes y packs especiales desde una
                plataforma simple, elegante y segura.
              </p>

              <div className="d-flex gap-3 flex-wrap">
                <Button as={Link} to="/wines" variant="light" size="lg">
                  Explorar vinos
                </Button>

                <Button as={Link} to="/register" variant="outline-light" size="lg">
                  Crear cuenta
                </Button>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      <section className="section-padding">
        <Container>
          <div className="section-header">
            <span className="eyebrow text-wine">Categorías</span>
            <h2>Encuentra el vino ideal</h2>
            <p>
              Explora nuestra selección por estilo y descubre nuevas etiquetas para cada
              ocasión.
            </p>
          </div>

          <Row className="g-4">
            <Col md={3} sm={6}>
              <Card className="category-card">
                <Card.Body>
                  <h4>Tintos</h4>
                  <p>Cabernet, Pinot Noir, Shiraz y blends.</p>
                </Card.Body>
              </Card>
            </Col>

            <Col md={3} sm={6}>
              <Card className="category-card">
                <Card.Body>
                  <h4>Blancos</h4>
                  <p>Chardonnay, Sauvignon Blanc y Riesling.</p>
                </Card.Body>
              </Card>
            </Col>

            <Col md={3} sm={6}>
              <Card className="category-card">
                <Card.Body>
                  <h4>Espumantes</h4>
                  <p>Brut, sparkling rosé y método tradicional.</p>
                </Card.Body>
              </Card>
            </Col>

            <Col md={3} sm={6}>
              <Card className="category-card">
                <Card.Body>
                  <h4>Packs</h4>
                  <p>Selecciones especiales para regalo o degustación.</p>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>

      <section className="section-padding bg-soft">
        <Container>
          <div className="section-header">
            <span className="eyebrow text-wine">Destacados</span>
            <h2>Vinos recomendados</h2>
            <p>Publicaciones destacadas disponibles en Boutique Seymour.</p>
          </div>

          <Row className="g-4">
            {featuredWines.map((wine) => (
              <Col lg={4} md={6} key={wine.id}>
                <WineCard wine={wine} onAddFavorite={addFavorite} />
              </Col>
            ))}
          </Row>
        </Container>
      </section>
    </>
  )
}

export default Home