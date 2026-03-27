/**
 * Login.jsx
 * Combined Login + Sign-up page with tab switching.
 * After successful auth, redirects to the page the user came from (or home).
 */
import { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { signIn, signUp } from '../services/authService.js'
import { useTheme } from '../context/ThemeContext.jsx'

export default function Login() {
  const [tab, setTab] = useState('login')   // 'login' | 'signup'
  const [form, setForm] = useState({ email: '', password: '', displayName: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const navigate = useNavigate()
  const location = useLocation()
  const from = location.state?.from?.pathname || '/'

  const handleChange = (e) => {
    setForm((p) => ({ ...p, [e.target.name]: e.target.value }))
    setError('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      if (tab === 'login') {
        await signIn(form.email, form.password)
      } else {
        if (!form.displayName.trim()) throw new Error('Display name required')
        await signUp(form.email, form.password, form.displayName)
      }
      navigate(from, { replace: true })
    } catch (err) {
      // Map Firebase error codes to friendly messages
      const msg = {
        'auth/user-not-found': 'No account found with this email.',
        'auth/wrong-password': 'Incorrect password.',
        'auth/email-already-in-use': 'This email is already registered.',
        'auth/weak-password': 'Password must be at least 6 characters.',
        'auth/invalid-email': 'Invalid email address.',
        'auth/invalid-credential': 'Invalid email or password.',
      }[err.code] || err.message
      setError(msg)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="login-page">
      <div className="login-card">
        {/* Logo */}
        <div className="login-logo">
          <div className="brand-icon" style={{ width: 44, height: 44, borderRadius: 12 }}>
            <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20" style={{ width: 20, height: 20, color: '#fff' }}>
              <path d="M5 3a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2V5a2 2 0 00-2-2H5zM5 11a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2v-2a2 2 0 00-2-2H5zM11 5a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V5zM14 11a1 1 0 011 1v1h1a1 1 0 110 2h-1v1a1 1 0 11-2 0v-1h-1a1 1 0 110-2h1v-1a1 1 0 011-1z" />
            </svg>
          </div>
          <h1 className="login-title">Content Hub</h1>
          <p className="login-subtitle">
            {tab === 'login' ? 'Sign in to your account' : 'Create a new account'}
          </p>
        </div>

        {/* Tab switcher */}
        <div className="login-tabs">
          <button
            className={`login-tab ${tab === 'login' ? 'active' : ''}`}
            onClick={() => { setTab('login'); setError('') }}
          >
            Sign In
          </button>
          <button
            className={`login-tab ${tab === 'signup' ? 'active' : ''}`}
            onClick={() => { setTab('signup'); setError('') }}
          >
            Sign Up
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="login-form">
          {tab === 'signup' && (
            <div className="field-group">
              <label className="field-label" htmlFor="displayName">Display Name</label>
              <input
                id="displayName" name="displayName" type="text" required
                value={form.displayName} onChange={handleChange}
                className="field-input" placeholder="Your name"
              />
            </div>
          )}

          <div className="field-group">
            <label className="field-label" htmlFor="email">Email</label>
            <input
              id="email" name="email" type="email" required
              value={form.email} onChange={handleChange}
              className="field-input" placeholder="you@example.com"
              autoComplete="username"
            />
          </div>

          <div className="field-group">
            <label className="field-label" htmlFor="password">Password</label>
            <input
              id="password" name="password" type="password" required
              value={form.password} onChange={handleChange}
              className="field-input" placeholder="••••••••"
              autoComplete={tab === 'login' ? 'current-password' : 'new-password'}
            />
          </div>

          {error && <p className="feedback error">{error}</p>}

          <button type="submit" disabled={loading} className="submit-btn">
            {loading
              ? (tab === 'login' ? 'Signing in…' : 'Creating account…')
              : (tab === 'login' ? 'Sign In' : 'Create Account')}
          </button>
        </form>

        {/* Role hint */}
        <p className="login-hint">
          💡 New accounts get <strong>User</strong> role. Ask an admin to promote you in Firestore.
        </p>
      </div>
    </div>
  )
}
