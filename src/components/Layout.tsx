import { Camera, Menu, X } from 'lucide-react'
import { useState } from 'react'
import { Link, NavLink, Outlet } from 'react-router-dom'
import { useSettings } from '../context/settings'
import { WhatsAppButton } from './WhatsAppButton'

const nav = [
  ['/', 'Home'],
  ['/catalogue', 'Catalogue'],
  ['/about', 'About'],
  ['/contact', 'Contact'],
]
const currentYear = new Date().getFullYear()

export function Layout() {
  const [open, setOpen] = useState(false)
  const { settings } = useSettings()
  return (
    <div className="app-shell">
      <header className="site-header">
        <div className="container nav">
          <Link to="/" className="brand" onClick={() => setOpen(false)}>
            <img className="brand-logo" src={settings.logo_url || '/mulani-logo.png'} alt="Mulani Jewellers"/>
          </Link>
          <button className="menu-button" onClick={() => setOpen(!open)} aria-label="Toggle menu">
            {open ? <X /> : <Menu />}
          </button>
          <nav className={open ? 'nav-links open' : 'nav-links'}>
            {nav.map(([to, label]) => <NavLink key={to} to={to} onClick={() => setOpen(false)}>{label}</NavLink>)}
          </nav>
          <WhatsAppButton className="button small" compact/>
        </div>
      </header>
      <main><Outlet /></main>
      <footer>
        <div className="container footer-grid">
          <div><h3>{settings.business_name}</h3><p>{settings.business_description}</p></div>
          <div><h4>Explore</h4><Link to="/catalogue">Catalogue</Link><Link to="/about">About us</Link><Link to="/contact">Contact</Link></div>
          <div><h4>Connect</h4>
            {settings.instagram_url && <a href={settings.instagram_url} target="_blank" rel="noreferrer"><Camera size={16}/> Instagram</a>}
            <WhatsAppButton className="footer-whatsapp" compact/>
          </div>
        </div>
        <div className="container copyright">© {currentYear} Mulani Jewellers. All rights reserved.</div>
      </footer>
    </div>
  )
}
