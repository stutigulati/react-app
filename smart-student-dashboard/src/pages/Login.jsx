import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export function Login() {
  const { login, isAuthenticated, hydrated } = useAuth()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    if (hydrated && isAuthenticated) {
      navigate('/dashboard', { replace: true })
    }
  }, [hydrated, isAuthenticated, navigate])

  function handleSubmit(e) {
    e.preventDefault()
    setError('')
    const result = login(email.trim(), password)
    if (!result.ok) {
      setError(result.message)
      return
    }
    navigate('/dashboard', { replace: true })
  }

  if (!hydrated) {
    return <p className="page-muted">Loading…</p>
  }

  return (
    <div className="auth-page">
      <div className="card auth-card">
        <h1>Login</h1>
        <form onSubmit={handleSubmit} className="form">
          {error && <p className="form-error" role="alert">{error}</p>}
          <label className="label">
            Email
            <input
              type="email"
              className="input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoComplete="email"
            />
          </label>
          <label className="label">
            Password
            <input
              type="password"
              className="input"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              autoComplete="current-password"
            />
          </label>
          <button type="submit" className="btn btn--primary btn--block">
            Log in
          </button>
        </form>
        <p className="auth-footer">
          <Link to="/signup">Sign up</Link>
        </p>
      </div>
    </div>
  )
}
