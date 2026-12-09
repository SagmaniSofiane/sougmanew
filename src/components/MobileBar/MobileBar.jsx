import { FaPhoneAlt, FaWhatsapp } from 'react-icons/fa'
import { business } from '../../data/site.js'
import './MobileBar.css'

export default function MobileBar() {
  return (
    <nav className="mbar" aria-label="Actions rapides">
      <a href={business.phoneHref}><FaPhoneAlt aria-hidden="true" /> Appeler</a>
      <a href={business.whatsapp} target="_blank" rel="noopener noreferrer"><FaWhatsapp aria-hidden="true" /> WhatsApp</a>
      <a className="mbar__main" href="#contact">Devis</a>
    </nav>
  )
}
