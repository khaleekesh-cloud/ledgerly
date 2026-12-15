import { navGroups } from '../data/transaction.js'

function Icon({ children }) { return <span className="icon" aria-hidden="true">{children}</span> }
function Avatar({ initials }) { return <span className="avatar avatar-4">{initials}</span> }

export default function Sidebar({ page, setPage, onToast, user, invoiceCount = 0, onLogout }) {
  const displayName = user?.displayName?.trim() || user?.email?.split('@')[0] || 'Ledgerly user'
  const initials = displayName.split(/\s+/).slice(0, 2).map((part) => part[0]).join('').toUpperCase()
  return <aside className="sidebar">
    <a href="#overview" className="brand" onClick={(event) => { event.preventDefault(); setPage('Overview') }}><span className="brand-mark">l</span><span>ledgerly<span className="brand-dot">.</span></span></a>
    <div className="business-switch"><span className="business-icon">M</span><span className="business-copy"><b>My business</b><small>Free plan</small></span><span className="switch-caret">⌄</span></div>
    <nav className="side-nav">{navGroups.map((group) => <div className="nav-group" key={group.label}><span className="nav-label">{group.label}</span>{group.items.map(([name, icon]) => <button key={name} className={`nav-item ${page === name ? 'active' : ''}`} onClick={() => setPage(name)}><Icon>{icon}</Icon><span>{name}</span>{name === 'Invoices' && <span className="nav-count">{invoiceCount}</span>}</button>)}</div>)}</nav>
    <div className="sidebar-bottom"><div className="plan-card"><span className="plan-icon">✦</span><b>Enjoying Ledgerly?</b><p>Upgrade for unlimited invoices and more.</p><button onClick={() => onToast('You’re all set to explore Ledgerly')}>Explore plans <span>→</span></button><div className="plan-orbit" /></div><button className={`nav-item settings-item ${page === 'Settings' ? 'active' : ''}`} onClick={() => setPage('Settings')}><Icon>⚙</Icon><span>Settings</span></button><div className="profile"><Avatar initials={initials}/><span><b>{displayName}</b><small>{user?.email || ''}</small></span><button className="logout-button" aria-label="Log out" title="Log out" onClick={onLogout}><span className="logout-symbol" aria-hidden="true">↪</span><span className="logout-label">Log out</span></button></div></div>
  </aside>
}
