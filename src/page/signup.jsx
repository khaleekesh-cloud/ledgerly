import { useState } from 'react'
import { authErrorMessage } from '../firebase.js'
import './signup.css'

export default function SignupPage({ onBack, onLogin, onCreateAccount }) {
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  const handleSubmit = async (event) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    if (data.get('password') !== data.get('confirmPassword')) {
      setError('Those passwords do not match yet.')
      return
    }
    setError('')
    setBusy(true)
    try {
      await onCreateAccount({ name: String(data.get('name')), email: String(data.get('email')), password: String(data.get('password')) })
    } catch (authError) {
      setError(authErrorMessage(authError))
    } finally {
      setBusy(false)
    }
  }

  return <main className="signup-page">
    <header className="signup-topbar">
      <a className="brand signup-brand" href="#home" onClick={(event) => { event.preventDefault(); onBack() }}><span className="brand-mark">l</span><span>ledgerly<span className="brand-dot">.</span></span></a>
      <p>Already have an account? <button onClick={onLogin}>Log in</button></p>
    </header>

    <div className="signup-layout">
      <aside className="signup-story">
        <span className="signup-story-kicker"><i/> A calmer way to keep your books</span>
        <h1>Make space for<br/>your next big thing.</h1>
        <p>Bring the everyday money details together, so you can spend less time catching up and more time moving your business forward.</p>
        <div className="signup-benefits">
          <div><span>↗</span><p><b>See what’s coming in</b><small>Keep income and expenses easy to follow.</small></p></div>
          <div><span>▤</span><p><b>Stay ahead of invoices</b><small>Know what’s paid and what needs a nudge.</small></p></div>
          <div><span>◫</span><p><b>Get the bigger picture</b><small>Review your business numbers in one place.</small></p></div>
        </div>
        <div className="signup-story-note"><span>✳</span><p>Simple books make room for better decisions.</p></div>
        <span className="signup-orbit signup-orbit-one"/><span className="signup-orbit signup-orbit-two"/>
      </aside>

      <section className="signup-form-panel">
        <>
          <span className="eyebrow">GET STARTED</span>
          <h2>Create your account</h2>
          <p className="signup-intro">Start with a clearer view of your business finances.</p>
          <form className="signup-form" onSubmit={handleSubmit}>
            <label>Full name<input name="name" type="text" autoComplete="name" placeholder="Your name" required/></label>
            <label>Work email<input name="email" type="email" autoComplete="email" placeholder="you@yourbusiness.com" required/></label>
            <div className="signup-password-grid">
              <label>Password<input name="password" type="password" autoComplete="new-password" minLength={8} placeholder="At least 8 characters" required/></label>
              <label>Confirm password<input name="confirmPassword" type="password" autoComplete="new-password" minLength={8} placeholder="Type it again" required/></label>
            </div>
            {error && <p className="signup-error" role="alert">{error}</p>}
            <button className="button button-primary signup-submit" type="submit" disabled={busy}>{busy ? 'Creating account…' : <>Create account <span>→</span></>}</button>
          </form>
          <p className="signup-preview-note"><b>Account security</b><br/>Your sign-in details are securely managed by Firebase Authentication.</p>
          <p className="signup-login-prompt">Already have an account? <button onClick={onLogin}>Log in</button></p>
        </>
      </section>
    </div>

    <footer className="signup-footer"><span>© 2026 Ledgerly</span><span>Your books, in balance.</span></footer>
  </main>
}
