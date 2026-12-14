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

  return <main className="login-page signup-page">
    <a className="login-brand brand" href="#home" onClick={(event) => { event.preventDefault(); onBack() }}><span className="brand-mark">l</span><span>ledgerly<span className="brand-dot">.</span></span></a>
    <section className="login-card signup-card">
      <div className="login-icon">✳</div>
      <span className="eyebrow">GET STARTED</span>
      <h1>{submitted ? 'Your preview is ready.' : 'Make room to grow.'}</h1>
      {submitted ? <>
        <p>Your sign-up form is complete. Account creation isn’t connected in this preview, and your details weren’t saved.</p>
        <button className="button button-primary login-submit" onClick={onLogin}>Continue to log in <span>→</span></button>
      </> : <>
        <p>Create an account to get your books in balance.</p>
        <form onSubmit={handleSubmit}>
          <label>Full name<input name="name" type="text" autoComplete="name" placeholder="Alex Chen" required/></label>
          <label>Work email<input name="email" type="email" autoComplete="email" placeholder="you@yourbusiness.com" required/></label>
          <div className="signup-password-grid">
            <label>Password<input name="password" type="password" autoComplete="new-password" minLength={8} placeholder="At least 8 characters" required/></label>
            <label>Confirm password<input name="confirmPassword" type="password" autoComplete="new-password" minLength={8} placeholder="Type it again" required/></label>
          </div>
          {error && <p className="signup-error" role="alert">{error}</p>}
          <button className="button button-primary login-submit" type="submit">Create account <span>→</span></button>
        </form>
        <div className="login-demo"><span>Preview mode</span><p>This demo form checks the fields only. It does not create an account or send or save your details.</p></div>
        <div className="login-signup">Already have an account? <button onClick={onLogin}>Log in</button></div>
      </>}
    </section>
    <footer className="login-footer">© 2026 Ledgerly <span>·</span> Your books, in balance.</footer>
  </main>
}