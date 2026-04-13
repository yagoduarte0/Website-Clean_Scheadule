import { useState, useEffect, useRef } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import Navbar from '../components/Navbar.jsx'
import Footer from '../components/Footer.jsx'
import { submitBooking, uploadPhotos } from '../../supabase.js'

const validators = {
  required: v => v.trim() !== '',
  email:    v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()),
}

function Field({ id, label, required, error, hint, children }) {
  return (
    <div className="form-group">
      <label className="form-label" htmlFor={id}>
        {label} {required && <span className="required">*</span>}
      </label>
      {children}
      {hint  && <span className="form-hint">{hint}</span>}
      {error && <span className="form-error visible" role="alert">{error}</span>}
    </div>
  )
}

const CLEANING_TYPES = [
  'Routine Cleaning',
  'Deep / Spring Cleaning',
  'Move Out / In Cleaning',
  'Disinfection Cleaning',
  'Carpet Cleaning',
  'Other / Multiple Services',
]

export default function Booking() {
  const [searchParams] = useSearchParams()
  const [step, setStep]           = useState(1)
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading]     = useState(false)
  const [errors, setErrors]       = useState({})
  const [photos, setPhotos]       = useState([])
  const photoInputRef = useRef(null)

  const tomorrow = new Date()
  tomorrow.setDate(tomorrow.getDate() + 1)
  const minDate = tomorrow.toISOString().split('T')[0]

  const [form, setForm] = useState({
    fullName: '', email: '', phone: '', address: '',
    bedrooms: '', bathrooms: '', livingRooms: '', area: '',
    cleaningType: '', specialInstructions: '',
    cleanDate: '', timeSlot: '', additionalNotes: '',
  })

  useEffect(() => {
    const type = searchParams.get('type')
    if (!type) return
    const decoded = decodeURIComponent(type).replace(/\+/g, ' ')
    const match = CLEANING_TYPES.find(
      t => t.toLowerCase().replace(/\s+/g, '') === decoded.toLowerCase().replace(/\s+/g, '')
    )
    if (match) setForm(prev => ({ ...prev, cleaningType: match }))
  }, [searchParams])

  const update = field => e => {
    setForm(prev => ({ ...prev, [field]: e.target.value }))
    if (errors[field]) setErrors(prev => ({ ...prev, [field]: '' }))
  }

  function validateStep1() {
    const e = {}
    if (!validators.required(form.fullName)) e.fullName = 'Full name is required.'
    if (!validators.required(form.email) || !validators.email(form.email)) e.email = 'Valid email address required.'
    if (!validators.required(form.phone)) e.phone = 'Phone number is required.'
    if (!validators.required(form.address)) e.address = 'Service address is required.'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  function validateStep2() {
    const e = {}
    if (!form.bedrooms)     e.bedrooms     = 'Required.'
    if (!form.bathrooms)    e.bathrooms    = 'Required.'
    if (!form.livingRooms)  e.livingRooms  = 'Required.'
    if (!form.cleaningType) e.cleaningType = 'Please select a cleaning type.'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  function validateStep3() {
    const e = {}
    if (!form.cleanDate) e.cleanDate = 'Preferred date is required.'
    if (!form.timeSlot)  e.timeSlot  = 'Please select a time slot.'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  function nextStep() {
    const valid = step === 1 ? validateStep1() : step === 2 ? validateStep2() : validateStep3()
    if (valid) { setStep(s => s + 1); window.scrollTo({ top: 0, behavior: 'smooth' }) }
  }

  function prevStep() {
    setStep(s => s - 1)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function addPhotos(files) {
    const list = [...files].filter(f => !photos.find(p => p.name === f.name))
    setPhotos(prev => [...prev, ...list])
  }

  function removePhoto(i) {
    setPhotos(prev => prev.filter((_, idx) => idx !== i))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    if (!validateStep3()) return
    setLoading(true)
    try {
      let photoUrls = []
      if (photos.length) photoUrls = await uploadPhotos(photos)
      await submitBooking({ ...form, photoUrls })
      setSubmitted(true)
    } catch (err) {
      alert('Error submitting booking: ' + (err.message || 'Please try again.'))
    } finally {
      setLoading(false)
    }
  }

  const stepLabels = ['Your Info', 'House Details', 'Schedule']

  if (submitted) {
    return (
      <>
        <Navbar />
        <PageHero />
        <main className="booking-page">
          <div className="container">
            <div className="booking-card">
              <div className="confirmation-box fade-up visible">
                <div className="confirmation-icon">✓</div>
                <h2>Booking Request Received!</h2>
                <p>Thank you for choosing SparkleHome. We'll contact you within 24 hours with your personalized quote and confirm your appointment.</p>
                <div style={{ marginTop: '2rem', display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                  <Link to="/" className="btn btn-dark">Back to Home</Link>
                </div>
              </div>
            </div>
          </div>
        </main>
        <Footer />
      </>
    )
  }

  return (
    <>
      <Navbar />
      <PageHero />
      <main className="booking-page">
        <div className="container">
          <div className="booking-card">

            {/* Progress */}
            <div className="step-progress" role="list" aria-label="Booking steps">
              <div className={`step-item${step === 1 ? ' active' : ''}${step > 1 ? ' done' : ''}`} role="listitem">
                <div className="step-circle">1</div>
                <div className="step-label">Your Info</div>
              </div>
              <div className={`step-connector${step > 1 ? ' done' : ''}`} aria-hidden="true" />
              <div className={`step-item${step === 2 ? ' active' : ''}${step > 2 ? ' done' : ''}`} role="listitem">
                <div className="step-circle">2</div>
                <div className="step-label">House Details</div>
              </div>
              <div className={`step-connector${step > 2 ? ' done' : ''}`} aria-hidden="true" />
              <div className={`step-item${step === 3 ? ' active' : ''}`} role="listitem">
                <div className="step-circle">3</div>
                <div className="step-label">Schedule</div>
              </div>
            </div>

            <form onSubmit={handleSubmit} noValidate>

              {/* ── Step 1: Personal Info ── */}
              {step === 1 && (
                <div className="step-panel active" role="group" aria-labelledby="step1Heading">
                  <h3 id="step1Heading" style={{ color: 'var(--primary)', marginBottom: '1.5rem' }}>Personal Information</h3>
                  <div className="form-row">
                    <Field id="fullName" label="Full Name" required error={errors.fullName}>
                      <input className={`form-control${errors.fullName ? ' error' : ''}`} type="text" id="fullName" placeholder="Jane Doe" autoComplete="name" value={form.fullName} onChange={update('fullName')} />
                    </Field>
                    <Field id="email" label="Email Address" required error={errors.email}>
                      <input className={`form-control${errors.email ? ' error' : ''}`} type="email" id="email" placeholder="jane@example.com" autoComplete="email" value={form.email} onChange={update('email')} />
                    </Field>
                  </div>
                  <div className="form-row">
                    <Field id="phone" label="Phone Number" required error={errors.phone}>
                      <input className={`form-control${errors.phone ? ' error' : ''}`} type="tel" id="phone" placeholder="(512) 555-0100" autoComplete="tel" value={form.phone} onChange={update('phone')} />
                    </Field>
                    <Field id="address" label="Service Address" required error={errors.address}>
                      <input className={`form-control${errors.address ? ' error' : ''}`} type="text" id="address" placeholder="1234 Main St, Austin, TX 78701" autoComplete="street-address" value={form.address} onChange={update('address')} />
                    </Field>
                  </div>
                  <div className="step-actions">
                    <span style={{ fontSize: '.83rem', color: 'var(--muted)' }}>Step 1 of 3</span>
                    <button type="button" className="btn btn-primary btn-next" onClick={nextStep}>
                      Next: House Details
                      <svg width="16" height="16" fill="white" viewBox="0 0 24 24"><path d="M9 18l6-6-6-6" /></svg>
                    </button>
                  </div>
                </div>
              )}

              {/* ── Step 2: House Details ── */}
              {step === 2 && (
                <div className="step-panel active" role="group" aria-labelledby="step2Heading">
                  <h3 id="step2Heading" style={{ color: 'var(--primary)', marginBottom: '1.5rem' }}>House Details</h3>
                  <div className="form-row-3">
                    <Field id="bedrooms" label="Bedrooms" required error={errors.bedrooms}>
                      <select className={`form-control${errors.bedrooms ? ' error' : ''}`} id="bedrooms" value={form.bedrooms} onChange={update('bedrooms')}>
                        <option value="">Select…</option>
                        {['Studio','1','2','3','4','5+'].map(v => <option key={v} value={v}>{v}</option>)}
                      </select>
                    </Field>
                    <Field id="bathrooms" label="Bathrooms" required error={errors.bathrooms}>
                      <select className={`form-control${errors.bathrooms ? ' error' : ''}`} id="bathrooms" value={form.bathrooms} onChange={update('bathrooms')}>
                        <option value="">Select…</option>
                        {['1','1.5','2','2.5','3','3+'].map(v => <option key={v} value={v}>{v}</option>)}
                      </select>
                    </Field>
                    <Field id="livingRooms" label="Living Areas" required error={errors.livingRooms}>
                      <select className={`form-control${errors.livingRooms ? ' error' : ''}`} id="livingRooms" value={form.livingRooms} onChange={update('livingRooms')}>
                        <option value="">Select…</option>
                        {['1','2','3','4+'].map(v => <option key={v} value={v}>{v}</option>)}
                      </select>
                    </Field>
                  </div>
                  <div className="form-row">
                    <Field id="area" label="Total Area (sq ft)" hint="Optional — helps us provide a more accurate quote.">
                      <input className="form-control" type="number" id="area" placeholder="e.g. 1500" min="100" max="20000" value={form.area} onChange={update('area')} />
                    </Field>
                    <Field id="cleaningType" label="Cleaning Type" required error={errors.cleaningType}>
                      <select className={`form-control${errors.cleaningType ? ' error' : ''}`} id="cleaningType" value={form.cleaningType} onChange={update('cleaningType')}>
                        <option value="">Select type…</option>
                        <option value="Routine Cleaning">Routine Cleaning — from $120</option>
                        <option value="Deep / Spring Cleaning">Deep / Spring Cleaning — from $200</option>
                        <option value="Move Out / In Cleaning">Move Out / In Cleaning — from $250</option>
                        <option value="Disinfection Cleaning">Disinfection Cleaning — from $350</option>
                        <option value="Carpet Cleaning">Carpet Cleaning — $35/room</option>
                        <option value="Other / Multiple Services">Other / Multiple Services</option>
                      </select>
                    </Field>
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="specialInstructions">Special Instructions</label>
                    <textarea className="form-control" id="specialInstructions" rows="3" placeholder="e.g. Please use fragrance-free products, focus on the kitchen…" value={form.specialInstructions} onChange={update('specialInstructions')} />
                  </div>

                  {/* Photo Upload */}
                  <div className="form-group">
                    <label className="form-label">
                      Upload Photos <span className="form-hint" style={{ display: 'inline', marginLeft: '.3rem' }}>(optional — help us see the space)</span>
                    </label>
                    <div
                      className="file-upload-area"
                      role="button"
                      tabIndex={0}
                      aria-label="Click to upload photos or drag and drop"
                      onClick={() => photoInputRef.current?.click()}
                      onKeyDown={e => e.key === 'Enter' && photoInputRef.current?.click()}
                      onDragOver={e => { e.preventDefault(); e.currentTarget.classList.add('dragover') }}
                      onDragLeave={e => e.currentTarget.classList.remove('dragover')}
                      onDrop={e => { e.preventDefault(); e.currentTarget.classList.remove('dragover'); addPhotos(e.dataTransfer.files) }}
                    >
                      <div className="file-upload-icon" aria-hidden="true">📷</div>
                      <div className="file-upload-text">
                        <strong>Click to upload</strong> or drag &amp; drop<br />
                        JPG, PNG or HEIC — up to 10MB each
                      </div>
                      <input ref={photoInputRef} type="file" className="file-upload-input" accept="image/*" multiple aria-hidden="true" onChange={e => { addPhotos(e.target.files); e.target.value = '' }} />
                    </div>
                    {photos.length > 0 && (
                      <div className="photo-previews" role="list" aria-label="Uploaded photos">
                        {photos.map((file, i) => (
                          <div key={file.name} className="photo-preview-item" role="listitem">
                            <img src={URL.createObjectURL(file)} alt={file.name} />
                            <button type="button" className="photo-preview-remove" onClick={() => removePhoto(i)} title="Remove">✕</button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="step-actions">
                    <button type="button" className="btn btn-outline btn-back" onClick={prevStep}>
                      <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24"><path d="M15 18l-6-6 6-6" /></svg>
                      Back
                    </button>
                    <button type="button" className="btn btn-primary btn-next" onClick={nextStep}>
                      Next: Schedule
                      <svg width="16" height="16" fill="white" viewBox="0 0 24 24"><path d="M9 18l6-6-6-6" /></svg>
                    </button>
                  </div>
                </div>
              )}

              {/* ── Step 3: Schedule & Review ── */}
              {step === 3 && (
                <div className="step-panel active" role="group" aria-labelledby="step3Heading">
                  <h3 id="step3Heading" style={{ color: 'var(--primary)', marginBottom: '1.5rem' }}>Schedule &amp; Review</h3>
                  <div className="form-row">
                    <Field id="cleanDate" label="Preferred Date" required error={errors.cleanDate}>
                      <input className={`form-control${errors.cleanDate ? ' error' : ''}`} type="date" id="cleanDate" min={minDate} value={form.cleanDate} onChange={update('cleanDate')} />
                    </Field>
                    <Field id="timeSlot" label="Preferred Time Slot" required error={errors.timeSlot}>
                      <select className={`form-control${errors.timeSlot ? ' error' : ''}`} id="timeSlot" value={form.timeSlot} onChange={update('timeSlot')}>
                        <option value="">Select…</option>
                        <option value="Morning (8am – 12pm)">Morning (8am – 12pm)</option>
                        <option value="Midday (12pm – 3pm)">Midday (12pm – 3pm)</option>
                        <option value="Afternoon (3pm – 6pm)">Afternoon (3pm – 6pm)</option>
                        <option value="Flexible / Any Time">Flexible / Any Time</option>
                      </select>
                    </Field>
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="additionalNotes">Additional Notes</label>
                    <textarea className="form-control" id="additionalNotes" rows="2" placeholder="Anything else we should know about access, parking, pets, etc." value={form.additionalNotes} onChange={update('additionalNotes')} />
                  </div>

                  <h4 style={{ color: 'var(--primary)', margin: '1.75rem 0 1rem' }}>Booking Summary</h4>
                  <SummaryCard title="Personal Information" rows={[['Name', form.fullName], ['Email', form.email], ['Phone', form.phone], ['Address', form.address]]} />
                  <SummaryCard title="House Details" rows={[['Bedrooms', form.bedrooms], ['Bathrooms', form.bathrooms], ['Total Area', form.area ? form.area + ' sq ft' : ''], ['Cleaning Type', form.cleaningType]]} />
                  <SummaryCard title="Schedule" rows={[['Date', form.cleanDate], ['Time Slot', form.timeSlot]]} />

                  <div className="alert alert-info">
                    <span aria-hidden="true">ℹ️</span>
                    <span>After you submit, we'll <strong>visit your property</strong> to assess the condition and provide a personalized quote. <strong>No payment required</strong> — you only confirm after approving the price.</span>
                  </div>

                  <div className="step-actions">
                    <button type="button" className="btn btn-outline btn-back" onClick={prevStep}>
                      <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24"><path d="M15 18l-6-6 6-6" /></svg>
                      Back
                    </button>
                    <button type="submit" className="btn btn-primary btn-lg" disabled={loading}>
                      {loading
                        ? <><span className="spinner" /> Submitting…</>
                        : <>Submit Quote Request <svg width="16" height="16" fill="white" viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7" /></svg></>
                      }
                    </button>
                  </div>
                </div>
              )}

            </form>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}

function PageHero() {
  return (
    <div className="page-hero" role="banner">
      <div className="container">
        <span className="section-label">Free Quote Request</span>
        <h1>Request Your Cleaning Quote</h1>
        <p>Fill out the form below. We'll visit your property, assess the condition, and send your personalized quote — you only confirm after you approve the price.</p>
      </div>
    </div>
  )
}

function SummaryCard({ title, rows }) {
  return (
    <div className="summary-card">
      <div className="summary-title">{title}</div>
      {rows.map(([label, value]) => (
        <div key={label} className="summary-row">
          <span className="label">{label}</span>
          <span className="value">{value || '—'}</span>
        </div>
      ))}
    </div>
  )
}
