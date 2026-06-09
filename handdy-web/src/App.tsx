import { useState, useEffect } from 'react'
import './App.css'
import productsData from './products.json'

function App() {
  const [scrolled, setScrolled] = useState(false)
  const [showScrollTop, setShowScrollTop] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
      setShowScrollTop(window.scrollY > 500)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    })
    setMenuOpen(false)
  }

  return (
    <div className="app">
      <nav className={`navbar ${scrolled ? 'scrolled' : ''} ${menuOpen ? 'menu-open' : ''}`}>
        <div className="container">
          <div className="logo" onClick={scrollToTop} style={{ cursor: 'pointer' }}>
            <img src="/assets/brand/LogoGrande.png" alt="Handdy Logo" />
          </div>
          
          <ul className={`nav-links ${menuOpen ? 'active' : ''}`}>
            <li><a href="#catalog" onClick={() => setMenuOpen(false)}>Colección</a></li>
            <li><a href="#features" onClick={() => setMenuOpen(false)}>Calidad</a></li>
            <li><a href="https://www.instagram.com/handdy.co/" target="_blank" rel="noopener noreferrer">Instagram</a></li>
          </ul>

          <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)}>
            <span className="bar"></span>
            <span className="bar"></span>
            <span className="bar"></span>
          </button>
        </div>
      </nav>

      {/* Botón Volver Arriba */}
      <button 
        className={`scroll-to-top ${showScrollTop ? 'visible' : ''}`} 
        onClick={scrollToTop}
        aria-label="Volver arriba"
      >
        ↑
      </button>

      <header className="hero">
        <div className="hero-bg"></div>
        <div className="hero-overlay"></div>
        <div className="container">
          <div className="hero-content">
            <img src="/assets/brand/LogoGrande.png" alt="Handdy" className="hero-logo" />
            <h1>Espacios que inspiran tu mejor versión.</h1>
            <a href="#catalog" className="btn">Explorar Colección</a>
          </div>
        </div>
      </header>

      <section id="features" className="features">
        <div className="container">
          <div className="features-grid">
            <div className="feature-item">
              <h3>Diseño Colombiano</h3>
              <p>Mano de obra local con estándares de calidad internacional, enfocada en la durabilidad.</p>
            </div>
            <div className="feature-item">
              <h3>Espacios Inteligentes</h3>
              <p>Nuestros escritorios extensibles se adaptan a las necesidades de tu día a día.</p>
            </div>
            <div className="feature-item">
              <h3>Materiales Premium</h3>
              <p>Seleccionamos las mejores texturas y acabados para garantizar una estética superior.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Parallax Section 1 */}
      <div className="parallax-section divider-1">
        <div className="parallax-content">
          <h2>Innovación en cada detalle</h2>
        </div>
      </div>

      <section id="catalog" className="catalog">
        <div className="container">
          <div className="catalog-header">
            <h2>Nuestra Serie Extensible</h2>
            <p>Descubre la versatilidad en cada acabado. Diseñados para durar y destacar.</p>
          </div>
          <div className="product-grid">
            {productsData.map((product) => (
              <a key={product.id} href="#" className="product-card">
                <div className="product-image">
                  <img src={product.images[0]} alt={product.name} />
                </div>
                <div className="product-info">
                  <span className="category">{product.category}</span>
                  <h3>Acabado {product.name}</h3>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Parallax Section 2 */}
      <div className="parallax-section divider-2">
        <div className="parallax-content">
          <h2>Tu oficina, a tu manera</h2>
        </div>
      </div>

      <section className="cta-section">
        <div className="container">
          <h2>¿Listo para renovar tu espacio?</h2>
          <a href="https://wa.me/tu-numero" className="btn btn-white">Hablar con un asesor</a>
        </div>
      </section>

      <footer>
        <div className="container">
          <div className="footer-grid">
            <div className="footer-brand">
              <img src="/assets/brand/LogoGrande.png" alt="Handdy" />
              <p>Transformamos la manera en que vives tu hogar a través de mobiliario funcional y estético.</p>
            </div>
            <div className="footer-links">
              <h4>Navegación</h4>
              <ul>
                <li><a href="#catalog">Colección</a></li>
                <li><a href="#features">Calidad</a></li>
                <li><a href="#">Términos y Condiciones</a></li>
              </ul>
            </div>
            <div className="footer-links">
              <h4>Contacto</h4>
              <ul>
                <li><a href="https://www.instagram.com/handdy.co/">Instagram</a></li>
                <li><a href="#">WhatsApp</a></li>
                <li><a href="#">Correo Electrónico</a></li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; {new Date().getFullYear()} Handdy. Todos los derechos reservados.</p>
            <p>Diseño por Handdy Team</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
