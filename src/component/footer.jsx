export default function Footer({ onToast }) {
  return <footer className="footer"><span>© 2026 Ledgerly, Inc.</span><div><a href="#help" onClick={(event) => { event.preventDefault(); onToast('Help center coming soon') }}>Help center</a><a href="#privacy" onClick={(event) => event.preventDefault()}>Privacy</a><span className="footer-status"><i/> All systems operational</span></div></footer>
}
