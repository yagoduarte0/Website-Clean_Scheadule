import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'

const StarIcon = () => (
  <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 2L9 9H2l5.5 4-2.1 6.5L12 16l6.6 3.5L16.5 13 22 9h-7L12 2z" />
  </svg>
)

const navLinks = [
  { to: '/',            label: 'Home' },
  { to: '/booking',     label: 'Book Now' },
  { to: '/#gallery',    label: 'Gallery' },
  { to: '/work-with-us',label: 'Work With Us' },
  { to: '/login',       label: 'Login' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
    document.body.style.overflow = ''
  }, [location.pathname])

  const toggleMenu = () => {
    const next = !menuOpen
    setMenuOpen(next)
    document.body.style.overflow = next ? 'hidden' : ''
  }

  const isActive = ({ to }) => {
    if (to === '/') return location.pathname === '/'
    if (to.includes('#')) return location.pathname === to.split('#')[0]
    return location.pathname.startsWith(to)
  }

  return (
    <>
      <div
        className={`mobile-nav-overlay${menuOpen ? ' open' : ''}`}
        onClick={toggleMenu}
      />
      <nav className={`mobile-nav${menuOpen ? ' open' : ''}`} aria-label="Mobile navigation">
        {navLinks.map(link => (
          <Link
            key={link.to}
            to={link.to}
            className={`nav-link${isActive(link) ? ' active' : ''}`}
          >
            {link.label}
          </Link>
        ))}
        <Link to="/booking" className="btn btn-primary nav-cta">Book a Cleaning</Link>
      </nav>

      <header className={`navbar${scrolled ? ' scrolled' : ''}`} role="banner">
        <div className="container navbar-inner">
          <Link to="/" className="navbar-logo" aria-label="SparkleHome home">
            <div className="logo-icon" aria-hidden="true"><StarIcon /></div>
            Sparkle<span>Home</span>
          </Link>

          <nav className="navbar-nav" aria-label="Main navigation">
            {navLinks.map(link => (
              <Link
                key={link.to}
                to={link.to}
                className={`nav-link${isActive(link) ? ' active' : ''}`}
              >
                {link.label}
              </Link>
            ))}
            <Link to="/booking" className="nav-link nav-cta">Book a Cleaning</Link>
          </nav>

          <button
            className={`hamburger${menuOpen ? ' open' : ''}`}
            onClick={toggleMenu}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
          >
            <span /><span /><span />
          </button>
        </div>
      </header>
    </>
  )
}
