import { Camera, Menu, MessageCircle, X } from 'lucide-react'
import { useState } from 'react'
import { Link, NavLink, Outlet } from 'react-router-dom'
import { whatsappUrl } from '../lib/utils'

const nav = [
  ['/', 'Home'],
  ['/catalogue', 'Catalogue'],
  ['/about', 'About'],
  ['/contact', 'Contact'],
]
const currentYear = new Date().getFullYear()

export function Layout() {
  const [open, setOpen] = useState(false)
  const whatsapp = whatsappUrl(import.meta.env.VITE_WHATSAPP_NUMBER)
  return (
    <div className="app-shell">
      <header className="site-header">
        <div className="container nav">
          <Link to="/" className="brand" onClick={() => setOpen(false)}>
            <span className="brand-mark">MJ</span>
            <span><strong>Mulani</strong><small>Jewellers</small></span>
          </Link>
          <button className="menu-button" onClick={() => setOpen(!open)} aria-label="Toggle menu">
            {open ? <X /> : <Menu />}
          </button>
          <nav className={open ? 'nav-links open' : 'nav-links'}>
            {nav.map(([to, label]) => <NavLink key={to} to={to} onClick={() => setOpen(false)}>{label}</NavLink>)}
          </nav>
          {whatsapp && <a className="button small" href={whatsapp} target="_blank" rel="noreferrer"><MessageCircle size={17}/> WhatsApp</a>}
        </div>
      </header>
      <main><Outlet /></main>
      <footer>
        <div className="container footer-grid">
          <div><h3>Mulani Jewellers</h3><p>Premium 1-gram gold-coated jewellery in Kondhwa Khurd, Pune.</p></div>
          <div><h4>Explore</h4><Link to="/catalogue">Catalogue</Link><Link to="/about">About us</Link><Link to="/contact">Contact</Link></div>
          <div><h4>Connect</h4>
            {import.meta.env.VITE_INSTAGRAM_URL && <a href={import.meta.env.VITE_INSTAGRAM_URL} target="_blank" rel="noreferrer"><Camera size={16}/> Instagram</a>}
            {whatsapp && <a href={whatsapp} target="_blank" rel="noreferrer"><MessageCircle size={16}/> WhatsApp</a>}
          </div>
        </div>
        <div className="container copyright">© {currentYear} Mulani Jewellers. All rights reserved.</div>
      </footer>
    </div>
  )
}
