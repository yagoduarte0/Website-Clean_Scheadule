import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar.jsx'
import { loginUser, registerUser, getCurrentUser, supabase } from '../../supabase.js'

const GoogleIcon = () => (
  <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
  </svg>
)

const FacebookIcon = () => (
  <svg viewBox="0 0 24 24" fill="#1877F2">
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
  </svg>
)

function EyeIcon({ off }) {
  return off
    ? <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>
    : <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
}

function PasswordInput({ id, value, onChange, placeholder, autoComplete }) {
  const [visible, setVisible] = useState(false)
  return (
    <div className="password-wrapper">
      <input
        className="form-control"
        type={visible ? 'text' : 'password'}
        id={id}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        autoComplete={autoComplete}
      />
      <button type="button" className="password-toggle" onClick={() => setVisible(v => !v)} aria-label="Toggle password visibility">
        <EyeIcon off={visible} />
      </button>
    </div>
  )
}

export default function Login() {
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState('login')
  const [msg, setMsg] = useState({ type: '', text: '' })

  // Login form state
  const [loginForm, setLoginForm] = useState({ email: '', password: '', remember: false })
  const [loginLoading, setLoginLoading] = useState(false)

  // Register form state
  const [regForm, setRegForm] = useState({ firstName: '', lastName: '', email: '', phone: '', password: '', confirm: '', agree: false })
  const [regLoading, setRegLoading] = useState(false)

  useEffect(() => {
    getCurrentUser().then(user => { if (user) navigate('/') })
  }, [navigate])

  const clearMsg = () => setMsg({ type: '', text: '' })
  const showError   = text => setMsg({ type: 'error',   text })
  const showSuccess = text => setMsg({ type: 'success', text })

  async function handleLogin(e) {
    e.preventDefault()
    if (!loginForm.email || !loginForm.password) return showError('Please enter your email and password.')
    setLoginLoading(true)
    clearMsg()
    try {
      await loginUser({ email: loginForm.email, password: loginForm.password })
      showSuccess('Login successful! Redirecting…')
      setTimeout(() => navigate('/'), 1200)
    } catch (err) {
      showError(err.message || 'Login failed. Please check your credentials.')
    } finally {
      setLoginLoading(false)
    }
  }

  async function handleRegister(e) {
    e.preventDefault()
    const { firstName, lastName, email, phone, password, confirm, agree } = regForm
    if (!firstName || !lastName || !email || !phone || !password) return showError('Please fill in all required fields.')
    if (password.length < 8) return showError('Password must be at least 8 characters.')
    if (password !== confirm)  return showError('Passwords do not match.')
    if (!agree)                return showError('You must agree to the Terms of Service.')
    setRegLoading(true)
    clearMsg()
    try {
      await registerUser({ firstName, lastName, email, phone, password })
      showSuccess('Account created! Check your email to confirm your registration.')
      setRegForm({ firstName: '', lastName: '', email: '', phone: '', password: '', confirm: '', agree: false })
    } catch (err) {
      showError(err.message || 'Registration failed. Please try again.')
    } finally {
      setRegLoading(false)
    }
  }

  async function handleForgotPassword() {
    if (!loginForm.email) return showError('Enter your email above first.')
    const { error } = await supabase.auth.resetPasswordForEmail(loginForm.email, {
      redirectTo: window.location.origin + '/login',
    })
    if (error) showError(error.message)
    else showSuccess(`Password reset link sent to ${loginForm.email}.`)
  }

  const updateLogin = field => e => setLoginForm(prev => ({ ...prev, [field]: e.target.type === 'checkbox' ? e.target.checked : e.target.value }))
  const updateReg   = field => e => setRegForm(prev =>   ({ ...prev, [field]: e.target.type === 'checkbox' ? e.target.checked : e.target.value }))

  return (
    <>
      <Navbar />
      <main className="auth-page" role="main">
        <div className="container">
          <div className="auth-card">

            {/* Logo */}
            <div className="auth-logo" aria-hidden="true">
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '.6rem' }}>
                <div className="logo-icon" style={{ width: '40px', height: '40px', borderRadius: '12px' }}>
                  <svg viewBox="0 0 24 24" style={{ width: '22px', height: '22px', fill: 'white' }}><path d="M12 2L9 9H2l5.5 4-2.1 6.5L12 16l6.6 3.5L16.5 13 22 9h-7L12 2z" /></svg>
                </div>
                <span className="auth-logo-text">Sparkle<span>Home</span></span>
              </div>
            </div>

            {/* Tabs */}
            <div className="auth-tabs" role="tablist" aria-label="Authentication options">
              <button className={`auth-tab${activeTab === 'login' ? ' active' : ''}`} role="tab" aria-selected={activeTab === 'login'} onClick={() => { setActiveTab('login'); clearMsg() }}>Sign In</button>
              <button className={`auth-tab${activeTab === 'register' ? ' active' : ''}`} role="tab" aria-selected={activeTab === 'register'} onClick={() => { setActiveTab('register'); clearMsg() }}>Create Account</button>
            </div>

            {/* Feedback */}
            {msg.text && (
              <div className={`alert ${msg.type === 'error' ? 'alert-error' : 'alert-success'}`} style={{ marginTop: '.75rem' }}>
                {msg.text}
              </div>
            )}

            {/* ── Login Form ── */}
            {activeTab === 'login' && (
              <div className="auth-form active" role="tabpanel">
                <div className="social-logins" aria-label="Social login options">
                  <button type="button" className="social-btn" aria-label="Continue with Google"><GoogleIcon /> Continue with Google</button>
                  <button type="button" className="social-btn" aria-label="Continue with Facebook"><FacebookIcon /> Continue with Facebook</button>
                </div>
                <div className="divider">or sign in with email</div>
                <form onSubmit={handleLogin} noValidate>
                  <div className="form-group">
                    <label className="form-label" htmlFor="loginEmail">Email Address <span className="required">*</span></label>
                    <input className="form-control" type="email" id="loginEmail" placeholder="jane@example.com" autoComplete="email" value={loginForm.email} onChange={updateLogin('email')} />
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="loginPassword">Password <span className="required">*</span></label>
                    <PasswordInput id="loginPassword" value={loginForm.password} onChange={updateLogin('password')} placeholder="Enter your password" autoComplete="current-password" />
                  </div>
                  <div className="form-options">
                    <label className="checkbox-label">
                      <input type="checkbox" checked={loginForm.remember} onChange={updateLogin('remember')} /> Remember me
                    </label>
                    <button type="button" className="forgot-link" style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--accent)', fontFamily: 'inherit', fontSize: 'inherit' }} onClick={handleForgotPassword}>
                      Forgot password?
                    </button>
                  </div>
                  <button type="submit" className="btn btn-primary btn-block btn-lg" disabled={loginLoading}>
                    {loginLoading ? <><span className="spinner" /> Signing in…</> : 'Sign In'}
                  </button>
                  <p style={{ textAlign: 'center', marginTop: '1.25rem', fontSize: '.85rem', color: 'var(--muted)' }}>
                    Don't have an account?{' '}
                    <button type="button" style={{ background: 'none', border: 'none', color: 'var(--accent)', fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit', fontSize: 'inherit' }} onClick={() => { setActiveTab('register'); clearMsg() }}>
                      Create one for free →
                    </button>
                  </p>
                </form>
              </div>
            )}

            {/* ── Register Form ── */}
            {activeTab === 'register' && (
              <div className="auth-form active" role="tabpanel">
                <div className="social-logins" aria-label="Social register options">
                  <button type="button" className="social-btn" aria-label="Sign up with Google"><GoogleIcon /> Sign up with Google</button>
                  <button type="button" className="social-btn" aria-label="Sign up with Facebook"><FacebookIcon /> Sign up with Facebook</button>
                </div>
                <div className="divider">or register with email</div>
                <form onSubmit={handleRegister} noValidate>
                  <div className="form-row">
                    <div className="form-group">
                      <label className="form-label" htmlFor="regFirstName">First Name <span className="required">*</span></label>
                      <input className="form-control" type="text" id="regFirstName" placeholder="Jane" autoComplete="given-name" value={regForm.firstName} onChange={updateReg('firstName')} />
                    </div>
                    <div className="form-group">
                      <label className="form-label" htmlFor="regLastName">Last Name <span className="required">*</span></label>
                      <input className="form-control" type="text" id="regLastName" placeholder="Doe" autoComplete="family-name" value={regForm.lastName} onChange={updateReg('lastName')} />
                    </div>
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="regEmail">Email Address <span className="required">*</span></label>
                    <input className="form-control" type="email" id="regEmail" placeholder="jane@example.com" autoComplete="email" value={regForm.email} onChange={updateReg('email')} />
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="regPhone">Phone Number <span className="required">*</span></label>
                    <input className="form-control" type="tel" id="regPhone" placeholder="(512) 555-0100" autoComplete="tel" value={regForm.phone} onChange={updateReg('phone')} />
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="regPassword">Password <span className="required">*</span></label>
                    <PasswordInput id="regPassword" value={regForm.password} onChange={updateReg('password')} placeholder="Min. 8 characters" autoComplete="new-password" />
                    <span className="form-hint">At least 8 characters with a mix of letters and numbers.</span>
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="regConfirmPassword">Confirm Password <span className="required">*</span></label>
                    <PasswordInput id="regConfirmPassword" value={regForm.confirm} onChange={updateReg('confirm')} placeholder="Repeat your password" autoComplete="new-password" />
                  </div>
                  <div className="form-group" style={{ marginBottom: '1.5rem' }}>
                    <label className="checkbox-label">
                      <input type="checkbox" checked={regForm.agree} onChange={updateReg('agree')} />
                      I agree to the <a href="#" style={{ color: 'var(--accent)' }}>Terms of Service</a> and <a href="#" style={{ color: 'var(--accent)' }}>Privacy Policy</a>
                    </label>
                  </div>
                  <button type="submit" className="btn btn-primary btn-block btn-lg" disabled={regLoading}>
                    {regLoading ? <><span className="spinner" /> Creating account…</> : 'Create Account'}
                  </button>
                  <p style={{ textAlign: 'center', marginTop: '1.25rem', fontSize: '.85rem', color: 'var(--muted)' }}>
                    Already have an account?{' '}
                    <button type="button" style={{ background: 'none', border: 'none', color: 'var(--accent)', fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit', fontSize: 'inherit' }} onClick={() => { setActiveTab('login'); clearMsg() }}>
                      Sign in →
                    </button>
                  </p>
                </form>
              </div>
            )}

          </div>
        </div>
      </main>
    </>
  )
}
