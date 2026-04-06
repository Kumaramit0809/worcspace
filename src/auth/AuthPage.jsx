import { useState } from 'react'
import { useAuth } from './AuthContext'

export default function AuthPage() {
  const { login, register } = useAuth()
  const [mode, setMode]     = useState('login')   // 'login' | 'register'
  const [form, setForm]     = useState({ name: '', email: '', password: '' })
  const [error, setError]   = useState('')
  const [loading, setLoading] = useState(false)

  const set = (k) => (e) => setForm(f => ({ ...f, [k]: e.target.value }))

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    if (!form.email || !form.password) return setError('Please fill in all fields.')
    if (mode === 'register' && !form.name.trim()) return setError('Please enter your name.')
    if (form.password.length < 6) return setError('Password must be at least 6 characters.')

    setLoading(true)
    const result = mode === 'login'
      ? login({ email: form.email, password: form.password })
      : register({ name: form.name, email: form.email, password: form.password })
    setLoading(false)

    if (result.error) setError(result.error)
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: '#0f1623',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: "'DM Sans', sans-serif",
      padding: '1rem',
    }}>
      <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600&display=swap" rel="stylesheet" />

      <div style={{
        width: '100%',
        maxWidth: 400,
        background: '#1a2236',
        borderRadius: 16,
        border: '1px solid rgba(255,255,255,0.07)',
        padding: '2rem',
      }}>
        {/* Logo */}
        <div style={{ marginBottom: '1.75rem', textAlign: 'center' }}>
          <div style={{
            width: 44, height: 44,
            background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
            borderRadius: 12,
            display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 20, fontWeight: 700, color: '#fff', marginBottom: 12,
          }}>W</div>
          <h1 style={{ color: '#fff', fontSize: 20, fontWeight: 600, margin: 0 }}>Worcspace</h1>
          <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: 13, margin: '4px 0 0' }}>
            {mode === 'login' ? 'Sign in to your workspace' : 'Create your account'}
          </p>
        </div>

        {/* Tab switcher */}
        <div style={{
          display: 'flex', background: 'rgba(255,255,255,0.05)',
          borderRadius: 8, padding: 3, marginBottom: '1.5rem',
        }}>
          {['login', 'register'].map(m => (
            <button key={m} onClick={() => { setMode(m); setError('') }} style={{
              flex: 1, padding: '7px 0', borderRadius: 6, border: 'none', cursor: 'pointer',
              fontSize: 13, fontWeight: 500, transition: 'all 0.15s',
              background: mode === m ? '#6366f1' : 'transparent',
              color: mode === m ? '#fff' : 'rgba(255,255,255,0.4)',
            }}>
              {m === 'login' ? 'Sign In' : 'Register'}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit}>
          {mode === 'register' && (
            <Field label="Full Name" type="text" value={form.name} onChange={set('name')} placeholder="Gaurav Kumar" />
          )}
          <Field label="Email" type="email" value={form.email} onChange={set('email')} placeholder="you@example.com" />
          <Field label="Password" type="password" value={form.password} onChange={set('password')} placeholder="Min 6 characters" />

          {error && (
            <div style={{
              background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)',
              borderRadius: 8, padding: '10px 12px', marginBottom: 16,
              color: '#f87171', fontSize: 13,
            }}>
              {error}
            </div>
          )}

          <button type="submit" disabled={loading} style={{
            width: '100%', padding: '11px 0', borderRadius: 8, border: 'none',
            background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
            color: '#fff', fontSize: 14, fontWeight: 600, cursor: loading ? 'not-allowed' : 'pointer',
            opacity: loading ? 0.7 : 1, transition: 'opacity 0.15s',
          }}>
            {loading ? 'Please wait...' : mode === 'login' ? 'Sign In' : 'Create Account'}
          </button>
        </form>
      </div>
    </div>
  )
}

function Field({ label, type, value, onChange, placeholder }) {
  return (
    <div style={{ marginBottom: 14 }}>
      <label style={{ display: 'block', color: 'rgba(255,255,255,0.6)', fontSize: 12, fontWeight: 500, marginBottom: 6 }}>
        {label}
      </label>
      <input
        type={type} value={value} onChange={onChange} placeholder={placeholder}
        style={{
          width: '100%', boxSizing: 'border-box',
          background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)',
          borderRadius: 8, padding: '10px 12px', color: '#fff', fontSize: 14,
          outline: 'none', transition: 'border-color 0.15s',
          fontFamily: 'inherit',
        }}
        onFocus={e => e.target.style.borderColor = '#6366f1'}
        onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
      />
    </div>
  )
}
