import { useState } from 'react'

export default function AuthPage({ onLogin, onRegister }) {
  const [mode, setMode] = useState('login')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')
    setSuccess('')

    if (mode === 'register') {
      const result = onRegister(name, email, password)
      if (result.success) {
        setSuccess(result.message)
        setMode('login')
        setPassword('')
      } else {
        setError(result.error)
      }
      return
    }

    const result = onLogin(email, password)
    if (!result.success) {
      setError(result.error)
    }
  }

  return (
    <div className="auth-screen">
      <div className="auth-logo">
        <span className="big-emoji">💜</span>
        <h1>CalmUZ</h1>
        <p>Ruhiy salomatlik platformasi</p>
      </div>

      <form className="auth-form" onSubmit={handleSubmit}>
        {error && <div className="auth-error">{error}</div>}
        {success && <div className="auth-success">{success}</div>}

        {mode === 'register' && (
          <div className="form-group">
            <label htmlFor="name">Ism</label>
            <input
              id="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ismingiz"
              autoComplete="name"
            />
          </div>
        )}

        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="email@example.com"
            autoComplete="email"
          />
        </div>

        <div className="form-group">
          <label htmlFor="password">Parol</label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
          />
        </div>

        <button type="submit" className="auth-btn">
          {mode === 'login' ? 'Kirish' : "Ro'yxatdan o'tish"}
        </button>
      </form>

      <div className="auth-switch">
        {mode === 'login' ? (
          <>
            Hisobingiz yo'qmi?
            <button
              type="button"
              onClick={() => {
                setMode('register')
                setError('')
                setSuccess('')
              }}
            >
              Ro'yxatdan o'ting
            </button>
          </>
        ) : (
          <>
            Allaqachon hisobingiz bormi?
            <button
              type="button"
              onClick={() => {
                setMode('login')
                setError('')
                setSuccess('')
              }}
            >
              Kirish
            </button>
          </>
        )}
      </div>
    </div>
  )
}
