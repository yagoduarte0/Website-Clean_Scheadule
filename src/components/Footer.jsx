import { Link } from 'react-router-dom'

const StarIcon = () => (
  <svg viewBox="0 0 24 24">
    <path d="M12 2L9 9H2l5.5 4-2.1 6.5L12 16l6.6 3.5L16.5 13 22 9h-7L12 2z" />
  </svg>
)

export default function Footer() {
  return (
    <footer className="footer" role="contentinfo">
      <div className="container">
        <div className="footer-grid">

          <div className="footer-brand">
            <Link to="/" className="navbar-logo" style={{ marginBottom: '1rem', display: 'inline-flex' }} aria-label="SparkleHome">
              <div className="logo-icon" aria-hidden="true"><StarIcon /></div>
              Sparkle<span>Home</span>
            </Link>
            <p>Professional house cleaning services that bring peace of mind. Trusted, insured, and dedicated to making your home shine.</p>
            <div className="footer-socials" aria-label="Social media links">
              <a href="#" className="social-link" aria-label="Facebook">
                <svg viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" /></svg>
              </a>
              <a href="#" className="social-link" aria-label="Instagram">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </a>
              <a href="#" className="social-link" aria-label="Twitter / X">
                <svg viewBox="0 0 24 24"><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z" /></svg>
              </a>
              <a href="#" className="social-link" aria-label="LinkedIn">
                <svg viewBox="0 0 24 24"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z" /><circle cx="4" cy="4" r="2" /></svg>
              </a>
            </div>
          </div>

          <nav aria-label="Quick links">
            <div className="footer-heading">Quick Links</div>
            <ul className="footer-links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/booking">Book a Cleaning</Link></li>
              <li><Link to="/#gallery">Gallery</Link></li>
              <li><Link to="/#pricing">Pricing</Link></li>
              <li><Link to="/work-with-us">Careers</Link></li>
              <li><Link to="/login">Login / Register</Link></li>
            </ul>
          </nav>

          <nav aria-label="Services">
            <div className="footer-heading">Services</div>
            <ul className="footer-links">
              <li><Link to="/booking">Standard Clean</Link></li>
              <li><Link to="/booking">Deep Clean</Link></li>
              <li><Link to="/booking">Move-In / Move-Out</Link></li>
              <li><Link to="/booking">Post-Renovation</Link></li>
              <li><Link to="/booking">Office Cleaning</Link></li>
            </ul>
          </nav>

          <address style={{ fontStyle: 'normal' }}>
            <div className="footer-heading">Contact</div>
            <div className="footer-contact">
              <div className="contact-item">
                <span className="contact-icon" aria-hidden="true">📍</span>
                <span>1234 Shine Ave, Suite 100<br />Austin, TX 78701</span>
              </div>
              <div className="contact-item">
                <span className="contact-icon" aria-hidden="true">📞</span>
                <a href="tel:+15125550100">(512) 555-0100</a>
              </div>
              <div className="contact-item">
                <span className="contact-icon" aria-hidden="true">✉️</span>
                <a href="mailto:hello@sparklehome.com">hello@sparklehome.com</a>
              </div>
              <div className="contact-item">
                <span className="contact-icon" aria-hidden="true">🕐</span>
                <span>Mon–Sat: 7am – 7pm</span>
              </div>
            </div>
          </address>

        </div>

        <div className="footer-bottom">
          <span>© 2025 SparkleHome. All rights reserved.</span>
          <nav className="footer-bottom-links" aria-label="Legal">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
            <a href="#">Cookie Policy</a>
          </nav>
        </div>
      </div>
    </footer>
  )
}
