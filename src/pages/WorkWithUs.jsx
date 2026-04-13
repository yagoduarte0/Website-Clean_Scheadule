import { useState, useRef } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar.jsx'
import Footer from '../components/Footer.jsx'
import { useScrollAnimation } from '../hooks/useScrollAnimation.js'
import { submitJobApplication, uploadResume } from '../../supabase.js'

const benefits = [
  { icon: '⏰', title: 'Flexible Hours',           text: 'Choose your own schedule. Whether you prefer mornings, afternoons, or weekends — we work around your life, not the other way around.', delay: 0 },
  { icon: '💵', title: 'Competitive Pay',           text: 'Earn above industry average rates with regular performance reviews, bonuses for 5-star reviews, and tips directly credited to you.', delay: 0.07 },
  { icon: '🎓', title: 'Free Training',             text: 'All new hires receive paid training in our cleaning techniques, safety protocols, and customer service best practices. No experience required.', delay: 0.14 },
  { icon: '🚗', title: 'Mileage Reimbursement',     text: 'We reimburse all work-related travel. Your time and costs getting from job to job are fully covered.', delay: 0.21 },
  { icon: '🏥', title: 'Health Benefits',           text: 'Full-time employees receive health, dental, and vision coverage. Part-timers have access to our wellness stipend program.', delay: 0.28 },
  { icon: '📈', title: 'Growth Opportunities',      text: 'From cleaning specialist to team lead to operations manager — we promote from within and invest in your career advancement.', delay: 0.35 },
]

const positions = [
  { title: 'Cleaning Specialist',           desc: "Deliver exceptional cleaning services to residential clients using SparkleHome's proven methods and eco-friendly products.", type: 'Full-time / Part-time', location: 'Austin, TX', salary: '$18–$24/hr', value: 'cleaning-specialist', delay: 0 },
  { title: 'Team Lead',                     desc: 'Lead a team of 3–5 cleaning specialists, ensure quality standards are met, coordinate schedules, and act as the key point of contact for client relationships.', type: 'Full-time', location: 'Austin, TX', salary: '$26–$32/hr', value: 'team-lead', delay: 0.1 },
  { title: 'Customer Service Representative', desc: 'Handle inbound and outbound client inquiries, manage bookings, resolve issues with professionalism and empathy, and help grow customer retention.', type: 'Full-time', location: 'Remote / Austin, TX', salary: '$20–$26/hr', value: 'customer-service', delay: 0.2 },
]

const values = [
  { icon: '🤝', title: 'Respect',        text: 'Every team member and client is treated with dignity and kindness, no exceptions.', delay: 0 },
  { icon: '✨', title: 'Excellence',     text: 'We hold ourselves to the highest standards and continuously raise the bar.', delay: 0.1 },
  { icon: '🌱', title: 'Sustainability', text: 'We use eco-friendly products and practices to protect your home and the planet.', delay: 0.2 },
  { icon: '🌟', title: 'Growth',         text: "We're committed to the personal and professional development of every team member.", delay: 0.3 },
]

export default function WorkWithUs() {
  useScrollAnimation()

  const [selectedPosition, setSelectedPosition] = useState('')
  const [resumeFile, setResumeFile]             = useState(null)
  const [submitted, setSubmitted]               = useState(false)
  const [loading, setLoading]                   = useState(false)
  const resumeInputRef = useRef(null)

  const [form, setForm] = useState({
    firstName: '', lastName: '', email: '', phone: '',
    position: '', experience: '', coverLetter: '', agree: false,
  })

  const update = field => e => setForm(prev => ({
    ...prev,
    [field]: e.target.type === 'checkbox' ? e.target.checked : e.target.value,
  }))

  function applyForPosition(pos) {
    setForm(prev => ({ ...prev, position: pos }))
    document.getElementById('applicationSection')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  async function handleSubmit(e) {
    e.preventDefault()
    const { firstName, lastName, email, phone, position, experience, coverLetter, agree } = form
    if (!firstName || !lastName || !email || !phone || !position || !experience || !coverLetter) {
      return alert('Please fill in all required fields.')
    }
    if (coverLetter.trim().length < 50) return alert('Cover letter must be at least 50 characters.')
    if (!agree) return alert('You must agree to the Privacy Policy.')
    setLoading(true)
    try {
      let resumeUrl = null
      if (resumeFile) resumeUrl = await uploadResume(resumeFile)

      await submitJobApplication({ firstName, lastName, email, phone, position, experience, coverLetter, resumeUrl })

      await fetch('https://formsubmit.co/ajax/mgcleaningnevada@gmail.com', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          _subject:    `Nova candidatura SparkleHome: ${position} — ${firstName} ${lastName}`,
          Nome:        `${firstName} ${lastName}`,
          Email:       email,
          Telefone:    phone,
          Cargo:       position,
          Experiência: experience,
          'Carta de Apresentação': coverLetter,
          Currículo:   resumeUrl || 'Não enviado',
        }),
      }).catch(() => {})

      setSubmitted(true)
    } catch (err) {
      alert('Error submitting application: ' + (err.message || 'Please try again.'))
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <Navbar />
      <main>

        {/* ── Careers Hero ── */}
        <section className="careers-hero" role="banner" aria-labelledby="careersHeroHeading">
          <div className="container">
            <span className="section-label">Join Our Team</span>
            <h1 id="careersHeroHeading">Build a Rewarding Career<br />With SparkleHome</h1>
            <p>We're more than a cleaning company — we're a community of dedicated professionals who take pride in transforming homes and improving lives. Join us and grow.</p>
            <a href="#openPositions" className="btn btn-primary btn-lg" style={{ marginRight: '1rem' }}>View Open Positions</a>
            <a href="#applicationSection" className="btn btn-white btn-lg">Apply Now</a>
          </div>
        </section>

        {/* ── Benefits ── */}
        <section className="section" id="benefits" aria-labelledby="benefitsHeading">
          <div className="container">
            <div className="section-center mb-3">
              <span className="section-label">Benefits</span>
              <h2 className="section-title" id="benefitsHeading">Why You'll Love Working Here</h2>
              <p className="section-sub">We invest in our people because they're the heart of everything we do.</p>
            </div>
            <div className="benefits-grid" style={{ marginTop: '3rem' }}>
              {benefits.map(b => (
                <div key={b.title} className="benefit-card fade-up" style={{ transitionDelay: `${b.delay}s` }}>
                  <div className="benefit-icon" aria-hidden="true">{b.icon}</div>
                  <h3>{b.title}</h3>
                  <p>{b.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Open Positions ── */}
        <section className="section" id="openPositions" style={{ background: 'var(--light)' }} aria-labelledby="positionsHeading">
          <div className="container">
            <div className="section-center mb-3">
              <span className="section-label">Open Positions</span>
              <h2 className="section-title" id="positionsHeading">We're Hiring!</h2>
              <p className="section-sub">Find the right role for you and become part of the SparkleHome family.</p>
            </div>
            <div className="positions-list" style={{ marginTop: '2.5rem' }} role="list">
              {positions.map(p => (
                <article key={p.value} className="position-card fade-up" style={{ transitionDelay: `${p.delay}s` }} role="listitem">
                  <div className="position-info">
                    <h3>{p.title}</h3>
                    <p style={{ fontSize: '.88rem', marginBottom: '.75rem' }}>{p.desc}</p>
                    <div className="position-meta">
                      <span className="position-tag tag-type">{p.type}</span>
                      <span className="position-tag tag-location">{p.location}</span>
                      <span className="position-tag tag-salary">{p.salary}</span>
                    </div>
                  </div>
                  <button className="btn btn-primary" onClick={() => applyForPosition(p.value)} aria-label={`Apply for ${p.title} position`}>
                    Apply Now
                  </button>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ── Values ── */}
        <section className="section" aria-labelledby="valuesHeading">
          <div className="container">
            <div className="section-center mb-3">
              <span className="section-label">Our Values</span>
              <h2 className="section-title" id="valuesHeading">What We Stand For</h2>
              <p className="section-sub">Our culture is built on a foundation of respect, excellence, and genuine care — for our clients, our team, and the environment.</p>
            </div>
            <div className="values-grid" style={{ marginTop: '3rem' }}>
              {values.map(v => (
                <div key={v.title} className="value-item fade-up" style={{ transitionDelay: `${v.delay}s` }}>
                  <div className="value-icon" aria-hidden="true">{v.icon}</div>
                  <h4>{v.title}</h4>
                  <p>{v.text}</p>
                </div>
              ))}
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '1rem', marginTop: '3.5rem', borderRadius: 'var(--radius-md)', overflow: 'hidden' }} aria-hidden="true">
              {['team1','team2','team3','team4'].map(seed => (
                <img key={seed} src={`https://picsum.photos/seed/${seed}/300/200`} alt="" style={{ width: '100%', height: '180px', objectFit: 'cover' }} loading="lazy" />
              ))}
            </div>
          </div>
        </section>

        {/* ── Application Form ── */}
        <section className="section" id="applicationSection" style={{ background: 'var(--light)' }} aria-labelledby="applicationHeading">
          <div className="container">
            <div className="section-center mb-3">
              <span className="section-label">Apply Today</span>
              <h2 className="section-title" id="applicationHeading">Submit Your Application</h2>
              <p className="section-sub">Take the first step toward a rewarding career. Fill out the form below and we'll be in touch within 5–7 business days.</p>
            </div>

            <div className="booking-card" style={{ maxWidth: '680px' }}>
              {submitted ? (
                <div className="confirmation-box">
                  <div className="confirmation-icon">✅</div>
                  <h2>Application Received!</h2>
                  <p>Thank you for applying to SparkleHome. Our team will review your application and get back to you within 3–5 business days.</p>
                  <Link to="/" className="btn btn-primary" style={{ marginTop: '1.5rem' }}>Back to Home</Link>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate encType="multipart/form-data">
                  <div className="form-row">
                    <div className="form-group">
                      <label className="form-label" htmlFor="applicantFirstName">First Name <span className="required">*</span></label>
                      <input className="form-control" type="text" id="applicantFirstName" placeholder="Jane" autoComplete="given-name" value={form.firstName} onChange={update('firstName')} />
                    </div>
                    <div className="form-group">
                      <label className="form-label" htmlFor="applicantLastName">Last Name <span className="required">*</span></label>
                      <input className="form-control" type="text" id="applicantLastName" placeholder="Doe" autoComplete="family-name" value={form.lastName} onChange={update('lastName')} />
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="form-group">
                      <label className="form-label" htmlFor="applicantEmail">Email Address <span className="required">*</span></label>
                      <input className="form-control" type="email" id="applicantEmail" placeholder="jane@example.com" autoComplete="email" value={form.email} onChange={update('email')} />
                    </div>
                    <div className="form-group">
                      <label className="form-label" htmlFor="applicantPhone">Phone Number <span className="required">*</span></label>
                      <input className="form-control" type="tel" id="applicantPhone" placeholder="(512) 555-0100" autoComplete="tel" value={form.phone} onChange={update('phone')} />
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="form-group">
                      <label className="form-label" htmlFor="appPosition">Position Applying For <span className="required">*</span></label>
                      <select className="form-control" id="appPosition" value={form.position} onChange={update('position')}>
                        <option value="">Select position…</option>
                        <option value="cleaning-specialist">Cleaning Specialist</option>
                        <option value="team-lead">Team Lead</option>
                        <option value="customer-service">Customer Service Representative</option>
                        <option value="other">Other / Open to Opportunities</option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label className="form-label" htmlFor="appExperience">Experience Level <span className="required">*</span></label>
                      <select className="form-control" id="appExperience" value={form.experience} onChange={update('experience')}>
                        <option value="">Select…</option>
                        <option value="No experience (willing to train)">No experience (willing to train)</option>
                        <option value="Less than 1 year">Less than 1 year</option>
                        <option value="1–2 years">1–2 years</option>
                        <option value="3–5 years">3–5 years</option>
                        <option value="5+ years">5+ years</option>
                      </select>
                    </div>
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="coverLetter">Cover Letter / Message <span className="required">*</span></label>
                    <textarea className="form-control" id="coverLetter" rows="5" placeholder="Tell us a little about yourself, why you want to join SparkleHome, and what makes you a great fit…" value={form.coverLetter} onChange={update('coverLetter')} />
                    <span className="form-hint">Minimum 50 characters.</span>
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="resumeUpload">Resume / CV (optional)</label>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
                      <button type="button" className="btn btn-outline" style={{ margin: 0, cursor: 'pointer' }} onClick={() => resumeInputRef.current?.click()}>
                        <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24"><path d="M14 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V8l-6-6zm4 18H6V4h7v5h5v11z" /></svg>
                        Upload Resume
                      </button>
                      <span style={{ fontSize: '.85rem', color: resumeFile ? 'var(--success)' : 'var(--muted)' }}>
                        {resumeFile ? resumeFile.name : 'PDF, DOC, or DOCX — max 5MB'}
                      </span>
                    </div>
                    <input ref={resumeInputRef} type="file" id="resumeUpload" name="resume" accept=".pdf,.doc,.docx" style={{ display: 'none' }} onChange={e => setResumeFile(e.target.files[0] || null)} />
                  </div>
                  <div className="form-group">
                    <label className="checkbox-label">
                      <input type="checkbox" checked={form.agree} onChange={update('agree')} />
                      I confirm that the information provided is accurate and agree to SparkleHome's <a href="#" style={{ color: 'var(--accent)' }}>Privacy Policy</a>.
                    </label>
                  </div>
                  <button type="submit" className="btn btn-primary btn-lg" style={{ marginTop: '1rem' }} disabled={loading}>
                    {loading
                      ? <><span className="spinner" /> Submitting…</>
                      : <>Submit Application <svg width="16" height="16" fill="white" viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7" /></svg></>
                    }
                  </button>
                </form>
              )}
            </div>
          </div>
        </section>

      </main>
      <Footer />
    </>
  )
}
