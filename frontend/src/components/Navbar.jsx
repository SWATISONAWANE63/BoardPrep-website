import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import Logo from './Logo.jsx'
import { navLinks } from '../data/siteConfig.js'

const linkClass = ({ isActive }) =>
  `rounded-lg px-3 py-2 text-sm font-semibold transition ${isActive ? 'bg-brand-50 text-brand-700' : 'text-slate-600 hover:text-brand-700'}`

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/90 backdrop-blur">
      <nav aria-label="Main" className="container-page flex h-16 max-w-7xl items-center justify-between">
        <div onClick={close}><Logo /></div>

        <div className="hidden items-center gap-1 xl:flex">
          {navLinks.map((link) => (
            <NavLink key={link.to} to={link.to} className={linkClass}>{link.label}</NavLink>
          ))}
          <Link to="/login" className="btn-primary ml-3">Login / Register</Link>
        </div>

        <button
          type="button"
          className="rounded-lg p-2 xl:hidden"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
        >
          {open ? <X /> : <Menu />}
        </button>
      </nav>

      {open && (
        <div id="mobile-menu" className="container-page flex max-h-[calc(100dvh-4rem)] flex-col gap-1 overflow-y-auto pb-4 xl:hidden">
          {navLinks.map((link) => (
            <NavLink key={link.to} to={link.to} className={linkClass} onClick={close}>{link.label}</NavLink>
          ))}
          <Link to="/login" className="btn-primary mt-2" onClick={close}>Login / Register</Link>
        </div>
      )}
    </header>
  )
}
