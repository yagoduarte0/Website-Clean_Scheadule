import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar.jsx'
import Footer from '../components/Footer.jsx'
import { useScrollAnimation } from '../hooks/useScrollAnimation.js'

const features = [
  {
    icon: <svg viewBox="0 0 24 24"><path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm-2 16l-4-4 1.41-1.41L10 14.17l6.59-6.59L18 9l-8 8z" /></svg>,
    title: '100% Satisfaction Guarantee',
    text: "Not happy? We'll re-clean for free. No questions asked, no hassle — your satisfaction is our top priority.",
    delay: 0,
  },
  {
    icon: <svg viewBox="0 0 24 24"><path d="M17 12h-5v5h5v-5zM16 1v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2h-1V1h-2zm3 18H5V8h14v11z" /></svg>,
    title: 'Flexible Scheduling',
    text: 'Morning, afternoon, or weekend — book a one-time clean or set up a recurring schedule that works for your lifestyle.',
    delay: 0.1,
  },
  {
    icon: <svg viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14H9V8h2v8zm4 0h-2V8h2v8z" /></svg>,
    title: 'Eco-Friendly Products',
    text: 'We use only non-toxic, plant-based cleaning solutions that are safe for children, pets, and the environment.',
    delay: 0.2,
  },
  {
    icon: <svg viewBox="0 0 24 24"><path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z" /></svg>,
    title: 'Vetted & Insured Staff',
    text: 'Every cleaner is background-checked, fully insured, and trained to our rigorous standards before entering your home.',
    delay: 0.3,
  },
]

const galleryItems = [
  { before: 'dirty_kitchen',  after: 'clean_kitchen',  caption: 'Kitchen Deep Clean',       beforeAlt: 'Kitchen before cleaning',     afterAlt: 'Kitchen after cleaning',     delay: 0 },
  { before: 'dirty_bathroom', after: 'clean_bathroom', caption: 'Bathroom Scrub & Shine',   beforeAlt: 'Bathroom before cleaning',    afterAlt: 'Bathroom after cleaning',    delay: 0.1 },
  { before: 'dirty_living',   after: 'clean_living',   caption: 'Living Room Refresh',      beforeAlt: 'Living room before cleaning', afterAlt: 'Living room after cleaning', delay: 0.15 },
  { before: 'dirty_bedroom',  after: 'clean_bedroom',  caption: 'Bedroom Standard Clean',   beforeAlt: 'Bedroom before cleaning',     afterAlt: 'Bedroom after cleaning',     delay: 0.2 },
]

const testimonials = [
  { text: '"SparkleHome transformed my house in just a few hours. The team was professional, thorough, and incredibly friendly. I\'ve been a subscriber for 8 months and couldn\'t be happier!"', author: 'Sarah Mitchell', location: 'Austin, TX', seed: 'avatar1', delay: 0 },
  { text: '"I requested a deep clean before a family event and was blown away by the results. Every corner, every shelf — spotless. My mother-in-law was impressed. That says it all!"',         author: 'James Kowalski', location: 'Denver, CO', seed: 'avatar2', delay: 0.1 },
  { text: '"As a mom of three with two dogs, keeping the house clean is a constant battle. SparkleHome\'s biweekly service has been a lifesaver. The eco-friendly products are a big plus too!"',author: 'Linda Rodriguez',location: 'Miami, FL',  seed: 'avatar3', delay: 0.2 },
]

const services = [
  {
    icon: '🧹', title: 'Routine Cleaning', price: <>From <strong>$120</strong></>, headerClass: 'mint', delay: 0, btnClass: 'btn-outline', type: 'Routine+Cleaning',
    items: ['Kitchen — countertop, fridge exterior, oven exterior, sweep & mop', 'Microwave inside & out', 'Bathrooms — toilets, showers, tubs, sinks, mirrors', 'Bedrooms — make bed, vacuum, dust', 'Living/Dining — dust, vacuum, mop', 'Laundry Room — wipe tops & visible areas', 'Dust blinds/shutters • Empty all trash cans', 'Front entrance sweep • Spot check doors & cabinets'],
  },
  {
    icon: '✨', title: 'Deep / Spring Cleaning', price: <>From <strong>$200</strong></>, headerClass: 'green', delay: 0.1, btnClass: 'btn-primary', type: 'Deep+Spring+Cleaning',
    items: ['Everything in Routine, plus:', 'Inside microwave • Sliding doors', 'Baseboards — dust & spot clean', 'Doors — wipe down & dust', 'Ceiling fans, lights, vents (step ladder)', 'Cabinets & drawers — outside only', 'Interior windows (if no furniture in the way)', 'Thorough top-to-bottom dusting'],
  },
  {
    icon: '🏠', title: 'Move Out / In Cleaning', price: <>From <strong>$250</strong></>, headerClass: 'sky', delay: 0.2, btnClass: 'btn-outline', type: 'Move+Out+In+Cleaning',
    items: ['Top to bottom — ready for next owners', 'Kitchen + microwave inside & out', 'Cabinets & drawers inside/out (must be empty)', 'Bathrooms — full deep clean', 'All rooms — dust, vacuum, mop', 'Interior windows — wipe down, dust ledge', 'Baseboards, doors, light switches', 'Ceiling fans, lights, vents (step ladder)'],
  },
  {
    icon: '🦠', title: 'Disinfection Cleaning', price: <>From <strong>$350</strong></>, headerClass: 'teal', delay: 0.1, btnClass: 'btn-outline', type: 'Disinfection+Cleaning',
    items: ['Remove loose dirt & grime (water + detergent)', 'Optional rinse to remove soap residue', 'Apply EPA-approved disinfectant per label directions', 'Full contact time — surfaces remain visibly wet to kill germs', 'Air dry or wipe with clean cloth', 'Ideal after illness, renovation, or move'],
  },
  {
    icon: '🪣', title: 'Carpet Cleaning', price: <><strong>$35</strong> / room</>, headerClass: 'warm', delay: 0.2, btnClass: 'btn-outline', type: 'Carpet+Cleaning',
    items: ['Deep extraction cleaning per room', 'Removes stains, odors & allergens', 'Can be added to any cleaning service', 'Price per room — quoted after property visit'],
  },
  {
    icon: '➕', title: 'Additional Services', price: 'Add-ons available', headerClass: 'purple', delay: 0.3, btnClass: 'btn-outline', type: null,
    items: [<>🧊 Refrigerator — inside &amp; out: <strong>$49</strong></>, <>🔥 Oven — inside &amp; out: <strong>$30</strong></>, <>🪟 Interior Windows: <strong>$20–$80</strong></>, <>🧱 Walls: <strong>$20–$100</strong> (no flat painted walls)</>, <>👕 Laundry: <strong>$25</strong> / basket</>, <>🪟 Blinds/Shutters: <strong>$20–$60</strong> extra if very dirty</>],
  },
]

const howSteps = [
  { num: 1, strong: 'Request',   sub: 'Fill out the form' },
  { num: 2, strong: 'We Visit',  sub: 'Assess your home' },
  { num: 3, strong: 'Get Quote', sub: 'Custom price for you' },
  { num: 4, strong: 'Confirmed', sub: 'We clean your home' },
]

export default function Home() {
  useScrollAnimation()

  return (
    <>
      <Navbar />
      <main>

        {/* ── Hero ────────────────────────────────────────── */}
        <section className="hero" aria-labelledby="heroHeading">
          <div className="container hero-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center' }}>
            <div className="hero-content">
              <div className="hero-badge">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2L9 9H2l5.5 4-2.1 6.5L12 16l6.6 3.5L16.5 13 22 9h-7L12 2z" /></svg>
                Trusted by 5,000+ households
              </div>
              <h1 id="heroHeading">Your Home,<br /><span>Perfectly Clean</span></h1>
              <p>Professional, eco-friendly cleaning tailored to your schedule. Book once, subscribe, or choose exactly the services you need — all backed by our 100% satisfaction guarantee.</p>
              <div className="hero-actions">
                <Link to="/booking" className="btn btn-primary btn-lg">
                  <svg width="18" height="18" fill="white" viewBox="0 0 24 24"><path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11zM7 10h5v5H7z" /></svg>
                  Book a Cleaning
                </Link>
                <a href="#features" className="btn btn-outline">Learn More</a>
              </div>
              <div className="hero-stats">
                {[['5K', '+', 'Homes Cleaned'], ['98', '%', 'Satisfaction Rate'], ['12', '+', 'Years in Service']].map(([n, s, l]) => (
                  <div key={l} className="stat-item">
                    <div className="stat-num">{n}<span>{s}</span></div>
                    <div className="stat-label">{l}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="hero-image">
              <div className="hero-image-frame">
                <img src="https://picsum.photos/seed/cleaning1/600/480" alt="Professionally cleaned bright living room" loading="eager" />
                <div className="hero-image-badge">
                  <div className="badge-icon">⭐</div>
                  <div className="badge-text">
                    <strong>4.9 / 5.0 Rating</strong>
                    <span>Based on 1,200+ reviews</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="hero-blob hero-blob-1" aria-hidden="true" />
          <div className="hero-blob hero-blob-2" aria-hidden="true" />
        </section>

        {/* ── Features ─────────────────────────────────── */}
        <section className="section features" id="features" aria-labelledby="featuresHeading">
          <div className="container">
            <div className="section-center mb-3">
              <span className="section-label">Why Choose Us</span>
              <h2 className="section-title" id="featuresHeading">Cleaning You Can Count On</h2>
              <p className="section-sub">We go beyond the surface to deliver spotless results every single time — because your home deserves the best.</p>
            </div>
            <div className="grid-4" style={{ marginTop: '3rem' }}>
              {features.map((f) => (
                <div key={f.title} className="feature-card fade-up" style={{ transitionDelay: `${f.delay}s` }}>
                  <div className="feature-icon" aria-hidden="true">{f.icon}</div>
                  <h3>{f.title}</h3>
                  <p>{f.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Gallery ──────────────────────────────────── */}
        <section className="section" id="gallery" aria-labelledby="galleryHeading">
          <div className="container">
            <div className="section-center mb-3">
              <span className="section-label">Before &amp; After</span>
              <h2 className="section-title" id="galleryHeading">The SparkleHome Difference</h2>
              <p className="section-sub">See the transformation for yourself — real results from real customers.</p>
            </div>
            <div className="gallery-grid" style={{ marginTop: '3rem' }}>
              {galleryItems.map((item) => (
                <div key={item.caption} className="gallery-item fade-up" style={{ transitionDelay: `${item.delay}s` }}>
                  <div className="gallery-compare">
                    <div className="gallery-compare-side">
                      <img src={`https://picsum.photos/seed/${item.before}/400/220`} alt={item.beforeAlt} loading="lazy" />
                      <span className="gallery-compare-label">Before</span>
                    </div>
                    <div className="gallery-compare-side">
                      <img src={`https://picsum.photos/seed/${item.after}/400/220`} alt={item.afterAlt} loading="lazy" />
                      <span className="gallery-compare-label after">After</span>
                    </div>
                    <div className="gallery-divider" aria-hidden="true">
                      <div className="gallery-divider-icon">↔</div>
                    </div>
                  </div>
                  <div className="gallery-caption">{item.caption}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Testimonials ─────────────────────────────── */}
        <section className="section testimonials" id="testimonials" aria-labelledby="testimonialsHeading">
          <div className="container">
            <div className="section-center mb-3">
              <span className="section-label">Testimonials</span>
              <h2 className="section-title" id="testimonialsHeading">What Our Customers Say</h2>
              <p className="section-sub">Don't take our word for it — hear from the families who trust SparkleHome every week.</p>
            </div>
            <div className="grid-3" style={{ marginTop: '3rem' }}>
              {testimonials.map((t) => (
                <div key={t.author} className="testimonial-card fade-up" style={{ transitionDelay: `${t.delay}s` }}>
                  <div className="stars" aria-label="5 out of 5 stars">★★★★★</div>
                  <p className="testimonial-text">{t.text}</p>
                  <div className="testimonial-author">
                    <img src={`https://picsum.photos/seed/${t.seed}/44/44`} alt={t.author} className="author-avatar" loading="lazy" />
                    <div>
                      <div className="author-name">{t.author}</div>
                      <div className="author-location">{t.location}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Services ─────────────────────────────────── */}
        <section className="section" id="pricing" aria-labelledby="servicesHeading">
          <div className="container">
            <div className="section-center mb-3">
              <span className="section-label">Our Services</span>
              <h2 className="section-title" id="servicesHeading">Professional Cleaning for Every Need</h2>
              <p className="section-sub">Submit your request, we visit your property and assess the condition, then send your personalized quote. No surprises — you only pay after approval.</p>
            </div>

            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap', margin: '2rem 0 3rem' }} aria-label="How it works">
              {howSteps.map((s, i) => (
                <span key={s.num} style={{ display: 'contents' }}>
                  <div className="how-step">
                    <div className="how-num">{s.num}</div>
                    <div className="how-text"><strong>{s.strong}</strong><br />{s.sub}</div>
                  </div>
                  {i < howSteps.length - 1 && <div className="how-arrow" aria-hidden="true">→</div>}
                </span>
              ))}
            </div>

            <div className="grid-3" style={{ marginTop: '1rem' }} role="list">
              {services.map((s) => (
                <div key={s.title} className="service-card fade-up" style={{ transitionDelay: `${s.delay}s` }} role="listitem">
                  <div className={`service-card-header ${s.headerClass}`}>
                    <div className="service-icon">{s.icon}</div>
                    <div>
                      <h3>{s.title}</h3>
                      <div className="service-price">{s.price}</div>
                    </div>
                  </div>
                  <ul className="service-includes">
                    {s.items.map((item, j) => <li key={j}>{item}</li>)}
                  </ul>
                  <Link to={s.type ? `/booking?type=${s.type}` : '/booking'} className={`btn ${s.btnClass}`} style={{ marginTop: 'auto' }}>
                    {s.type ? 'Request Quote' : 'Add to Booking'}
                  </Link>
                </div>
              ))}
            </div>

            <p style={{ textAlign: 'center', marginTop: '2.5rem', fontSize: '.85rem', color: 'var(--muted)', maxWidth: '640px', marginLeft: 'auto', marginRight: 'auto' }}>
              ⚠️ Please move furniture before cleaners arrive if you'd like us to clean behind/underneath it.
              We do not clean hazardous materials, remove mold, or restore rust. Extra charge applies for poorly kept properties.
            </p>
          </div>
        </section>

        {/* ── CTA Banner ───────────────────────────────── */}
        <section className="section" style={{ background: 'var(--accent-light)', borderTop: '2px solid rgba(46,196,138,.2)', borderBottom: '2px solid rgba(46,196,138,.2)' }} aria-labelledby="ctaHeading">
          <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '2rem', flexWrap: 'wrap' }}>
            <div>
              <h2 style={{ color: 'var(--primary)', marginBottom: '.5rem' }} id="ctaHeading">Ready for a Spotless Home?</h2>
              <p style={{ margin: 0 }}>Submit your request today — we visit, assess, and send your personalized quote within <strong style={{ color: 'var(--accent-dark)' }}>24 hours</strong>.</p>
            </div>
            <Link to="/booking" className="btn btn-primary btn-lg" style={{ flexShrink: 0 }}>Request a Free Quote</Link>
          </div>
        </section>

      </main>
      <Footer />
    </>
  )
}
