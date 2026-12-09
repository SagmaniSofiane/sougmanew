import { useEffect, useState } from 'react'
import { FaBars, FaTimes } from 'react-icons/fa'
import Logo from '../Logo/Logo.jsx'
import Button from '../Button/Button.jsx'
import useActiveSection from '../../hooks/useActiveSection.js'
import { navLinks } from '../../data/site.js'
import './Navbar.css'

const ids = navLinks.map((l) => l.id)

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const active = useActiveSection(ids)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = '' }
  }, [open])

  const onDark = !scrolled || open
  const close = () => setOpen(false)

  return (
    <header className={`nav ${scrolled ? 'is-scrolled' : ''} ${open ? 'is-open' : ''}`}>
      <div className="wrap nav__bar">
        <a href="#accueil" className="nav__brand" aria-label="VIDE MAISON SOUGMAHOUSE, retour à l’accueil" onClick={close}>
          <Logo tone={onDark ? 'light' : 'dark'} />
        </a>
        <nav id="menu" className="nav__panel" aria-label="Navigation principale">
          <ul>
            {navLinks.map((l) => (
              <li key={l.id}>
                <a href={`#${l.id}`} className={active === l.id ? 'is-active' : ''} aria-current={active === l.id ? 'true' : undefined} onClick={close}>{l.label}</a>
              </li>
            ))}
          </ul>
          <Button href="#contact" size="sm" className="nav__cta" onClick={close}>Demander un devis</Button>
        </nav>
        <button className="nav__toggle" aria-expanded={open} aria-controls="menu" aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'} onClick={() => setOpen(!open)}>
          {open ? <FaTimes /> : <FaBars />}
        </button>
      </div>
    </header>
  )
}
