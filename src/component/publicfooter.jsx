import { useState } from 'react'
import './PublicFooter.css'

const footerGroups = [
  { title: 'Explore', links: ['Features', 'How it works', 'Sign in'] },
  { title: 'Workspace', links: ['Transactions', 'Income', 'Expenses', 'Invoices', 'Reports'] },
  { title: 'Company', links: ['About Ledgerly', 'Contact', 'Careers'] },
  { title: 'Policies', links: ['Privacy', 'Terms', 'Cookies'] },
]

export default function PublicFooter({ onLogin, onNavigate, onToast }) {
  const [submitted, setSubmitted] = useState(false)

  const followLink = (label) => {
    if (label === 'Sign in') onLogin()
    else if (['Transactions', 'Income', 'Expenses', 'Invoices', 'Reports'].includes(label)) {
      if (onNavigate) onNavigate(label)
      else onLogin()
    }
    else if (label === 'Features' || label === 'How it works') {
      const section = document.querySelector(label === 'Features' ? '#features' : '#how-it-works')
      if (section) section.scrollIntoView({ behavior: 'smooth' })
      else onNavigate?.('Overview')
    }
    else onToast(`${label} information is coming soon.`)
  }

  const submitNewsletter = (event) => {
    event.preventDefault()
    setSubmitted(true)
    event.currentTarget.reset()
  }

  return <footer className="public-footer-full">
    <div className="public-footer-inner">
      <div className="public-footer-grid">
        <section className="footer-about"><a className="footer-brand" href="#home"><span className="footer-brand-mark">l</span><span><b>ledgerly</b><small>Simple books. Clear mind.</small></span></a><p>Thoughtful bookkeeping for small businesses. Keep your money organized and your focus on the work you love.</p></section>
        {footerGroups.map((group) => <nav className="footer-link-group" key={group.title} aria-label={group.title}><h2>{group.title}</h2>{group.links.map((link) => <button key={link} onClick={() => followLink(link)}>{link}</button>)}</nav>)}
      </div>
      <div className="footer-lower-grid">
        <section className="newsletter"><h2>Good notes, once in a while.</h2><p>Product tips and bookkeeping ideas, if you want them.</p><form onSubmit={submitNewsletter}><label className="sr-only" htmlFor="footer-email">Email address</label><input id="footer-email" type="email" placeholder="Your email address" required/><button type="submit">Subscribe <span>→</span></button></form><small className="newsletter-note">Preview only. This form doesn’t send or save your email.</small>{submitted && <p className="newsletter-confirm" role="status">Thanks! Newsletter signup will be available soon.</p>}</section>
        <nav className="footer-link-group footer-resources" aria-label="Resources"><h2>Resources</h2><button onClick={() => onToast('FAQs are coming soon.')}>FAQs</button><button onClick={() => onToast('Bookkeeping guides are coming soon.')}>Bookkeeping guides</button><button onClick={() => onToast('Help center is coming soon.')}>Help center</button></nav>
        <section className="footer-contact"><h2>Contact</h2><p>Have a question about getting started?</p><button onClick={() => onToast('Contact options are coming soon.')}>Get in touch <span>→</span></button></section>
      </div>
      <div className="footer-bottom"><span>© 2026 Ledgerly, Inc. All rights reserved.</span><span className="footer-tagline">Built for a little more peace of mind.</span><div className="footer-socials" aria-label="Social links coming soon"><button aria-label="LinkedIn coming soon" onClick={() => onToast('Social links are coming soon.')}>in</button><button aria-label="Instagram coming soon" onClick={() => onToast('Social links are coming soon.')}>◎</button><button aria-label="Email coming soon" onClick={() => onToast('Contact options are coming soon.')}>✉</button></div></div>
    </div>
  </footer>
}
