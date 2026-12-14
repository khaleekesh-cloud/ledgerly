import { useState } from 'react'
import './signup.css'

export default function SignupPage({ onBack, onLogin }) {
  const [error, setError] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (event) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    if (data.get('password') !== data.get('confirmPassword')) {
      setError('Those passwords do not match yet.')
      return
    }
    setError('')
    setSubmitted(true)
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
        {submitted ? <div className="signup-success">
          <div className="signup-success-icon">✓</div>
          <span className="eyebrow">SIGN-UP PREVIEW</span>
          <h2>Your preview is ready.</h2>
          <p>Account creation isn’t connected yet, and your details weren’t saved. You can still explore the Ledgerly demo.</p>
          <button className="button button-primary signup-submit" onClick={onLogin}>Continue to log in <span>→</span></button>
        </div> : <>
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
            <button className="button button-primary signup-submit" type="submit">Create account <span>→</span></button>
          </form>
          <p className="signup-preview-note"><b>Preview mode</b><br/>This form checks your entries only. It doesn’t create an account or send or save your details.</p>
          <p className="signup-login-prompt">Already have an account? <button onClick={onLogin}>Log in</button></p>
        </>}
      </section>
    </div>

    <footer className="signup-footer"><span>© 2026 Ledgerly</span><span>Your books, in balance.</span></footer>
  </main>
}
