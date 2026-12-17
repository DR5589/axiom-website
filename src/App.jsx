import { useEffect, useState } from 'react'
import { Link, useLocation } from './router.jsx'
import { Home, Suppliers, Buyers, Capabilities, Contact, NotFound } from './pages.jsx'

const NAV = [
  ['/suppliers', 'For suppliers'],
  ['/buyers', 'For government buyers'],
  ['/capabilities', 'Capabilities'],
  ['/contact', 'Contact'],
]

const PAGES = {
  '/': [Home, 'Axiom Group, Inc. | SDVOSB distributor for government buyers'],
  '/suppliers': [Suppliers, 'For suppliers | Axiom Group, Inc.'],
  '/buyers': [Buyers, 'For government buyers | Axiom Group, Inc.'],
  '/capabilities': [Capabilities, 'Capabilities | Axiom Group, Inc.'],
  '/contact': [Contact, 'Contact | Axiom Group, Inc.'],
}

// Links to the old one-page site used anchors; send them to the page that now holds the content.
const OLD_ANCHORS = {
  '#suppliers': '/suppliers',
  '#services': '/capabilities',
  '#partners': '/capabilities',
  '#about': '/buyers',
  '#contact': '/contact',
}

function App() {
  const { pathname, search } = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const target = OLD_ANCHORS[window.location.hash]
    if (window.location.pathname === '/' && target) {
      window.history.replaceState({}, '', target)
      window.dispatchEvent(new PopStateEvent('popstate'))
    }
  }, [])

  const path = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname
  const [Page, title] = PAGES[path] || [NotFound, 'Page not found | Axiom Group, Inc.']

  useEffect(() => {
    document.title = title
  }, [title])

  return (
    <div className="site">
      <a className="skip" href="#main">Skip to content</a>

      <header className="masthead">
        <div className="wrap masthead-row">
          <Link to="/" className="masthead-logo" onNavigate={() => setMenuOpen(false)}>
            <img src="/logo-white.svg" alt="Axiom Group" />
          </Link>

          <button
            type="button"
            className="menu-toggle"
            aria-expanded={menuOpen}
            aria-controls="site-nav"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? 'Close' : 'Menu'}
          </button>

          <nav id="site-nav" className={menuOpen ? 'nav is-open' : 'nav'} aria-label="Main">
            {NAV.map(([to, label]) => (
              <Link
                key={to}
                to={to}
                className="nav-link"
                aria-current={path === to ? 'page' : undefined}
                onNavigate={() => setMenuOpen(false)}
              >
                {label}
              </Link>
            ))}
          </nav>
        </div>
      </header>

      <main id="main">
        <Page search={search} />
      </main>

      <footer className="footer">
        <div className="wrap footer-row">
          <div className="footer-id">
            <img className="footer-logo" src="/logo-white.svg" alt="Axiom Group" />
            <p>Axiom Group, Inc.<br />Chicago, Illinois</p>
            <p className="footer-codes">SDVOSB | UEI XSVAANVXZGM1 | CAGE 181C2</p>
          </div>

          <nav className="footer-nav" aria-label="Footer">
            {NAV.map(([to, label]) => (
              <Link key={to} to={to} className="footer-link">{label}</Link>
            ))}
          </nav>

          {/* Certification badge row. Partner-program badges get added here. */}
          <div className="footer-badges">
            <img
              src="/sba-sdvosb-badge.png"
              alt="SBA Certified Service-Disabled Veteran-Owned Small Business"
              width="96"
              height="120"
            />
          </div>
        </div>
        <div className="wrap footer-legal">© 2026 Axiom Group, Inc. All rights reserved.</div>
      </footer>
    </div>
  )
}

export default App
