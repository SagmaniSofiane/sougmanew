import { FaArrowUp, FaPhoneAlt, FaWhatsapp, FaEnvelope } from 'react-icons/fa'
import Logo from '../Logo/Logo.jsx'
import { business, navLinks } from '../../data/site.js'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer__grid">
        <div className="footer__brand">
          <Logo tone="light" />
          <p>Vide maison et nettoyage de maison à Bruxelles et dans ses environs. Contactez-nous pour parler de votre projet.</p>
        </div>
        <nav aria-label="Navigation du pied de page">
          <h2 className="footer__title">Navigation</h2>
          {navLinks.map((l) => <a key={l.id} href={`#${l.id}`}>{l.label}</a>)}
        </nav>
        <div>
          <h2 className="footer__title">Contact</h2>
          <a href={business.phoneHref}><FaPhoneAlt aria-hidden="true" /> {business.phone}</a>
          <a href={business.whatsapp} target="_blank" rel="noopener noreferrer"><FaWhatsapp aria-hidden="true" /> WhatsApp</a>
          <a href={business.emailHref}><FaEnvelope aria-hidden="true" /> {business.email}</a>
          {business.socials.map((s) => <a key={s.href} href={s.href} target="_blank" rel="noopener noreferrer">{s.label}</a>)}
        </div>
      </div>
      <div className="wrap footer__bottom">
        <small>© {new Date().getFullYear()} {business.name}. Tous droits réservés.</small>
        <a className="footer__top" href="#accueil"><FaArrowUp aria-hidden="true" /> Retour en haut</a>
      </div>
    </footer>
  )
}
