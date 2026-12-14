import { useState } from 'react'
import { authErrorMessage } from '../firebase.js'

export default function LoginPage({ onBack, onSubmit, onResetPassword, onSignUp }) {
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const [email, setEmail] = useState('')

  const handleSubmit = async (event) => {
    event.preventDefault()
    setBusy(true)
    setError('')
    setMessage('')
    try { await onSubmit(event) }
    catch (authError) { setError(authErrorMessage(authError)) }
    finally { setBusy(false) }
  }

  const handleReset = async () => {
    setBusy(true)
    setError('')
    setMessage('')
    try {
      await onResetPassword(email)
      setMessage('If that email belongs to an account, a password reset link is on its way.')
    } catch (authError) { setError(authErrorMessage(authError)) }
    finally { setBusy(false) }
  }

  return <main className="login-page"><a className="login-brand brand" href="#home" onClick={(event) => { event.preventDefault(); onBack() }}><span className="brand-mark">l</span><span>ledgerly<span className="brand-dot">.</span></span></a><section className="login-card"><div className="login-icon">✳</div><span className="eyebrow">WELCOME BACK</span><h1>Good to see you.</h1><p>Log in to pick up where you left off.</p><form onSubmit={handleSubmit}><label>Email address<input name="email" type="email" autoComplete="username" placeholder="you@yourbusiness.com" value={email} onChange={(event) => setEmail(event.target.value)} required/></label><label>Password<span className="password-row"><input name="password" type="password" autoComplete="current-password" placeholder="Enter your password" required/><button type="button" onClick={(event) => { const input = event.currentTarget.previousElementSibling; input.type = input.type === 'password' ? 'text' : 'password'; event.currentTarget.textContent = input.type === 'password' ? 'Show' : 'Hide' }}>Show</button></span></label><div className="login-options"><label><input name="remember" type="checkbox"/> Remember me</label><button type="button" onClick={handleReset} disabled={busy}>Forgot password?</button></div>{error && <p className="login-message" role="alert">{error}</p>}{message && <p className="login-message" role="status">{message}</p>}<button className="button button-primary login-submit" type="submit" disabled={busy}>{busy ? 'Signing in…' : <>Log in <span>→</span></>}</button></form><div className="login-demo"><span>Secure sign-in</span><p>Your password is handled securely by Firebase Authentication.</p></div><div className="login-signup">New to Ledgerly? <button onClick={onSignUp}>Create an account</button></div></section><footer className="login-footer">© 2026 Ledgerly <span>·</span> Your books, in balance.</footer></main>
}
