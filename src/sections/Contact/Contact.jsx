import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaWhatsapp } from 'react-icons/fa'
import SectionTitle from '../../components/SectionTitle/SectionTitle.jsx'
import Button from '../../components/Button/Button.jsx'
import WhatsAppButton from '../../components/WhatsAppButton/WhatsAppButton.jsx'
import ContactForm from './ContactForm.jsx'
import { business } from '../../data/site.js'
import './Contact.css'

const cards = [
  { icon: FaPhoneAlt, label: 'Téléphone', value: business.phone, href: business.phoneHref },
  { icon: FaWhatsapp, label: 'WhatsApp', value: 'Écrire un message', href: business.whatsapp, external: true },
  { icon: FaEnvelope, label: 'E-mail', value: business.email, href: business.emailHref },
  { icon: FaMapMarkerAlt, label: 'Zone d’intervention', value: business.location },
]

export default function Contact() {
  return (
    <section id="contact" className="section contact" aria-labelledby="contact-title">
      <div className="wrap contact__grid">
        <div>
          <SectionTitle id="contact-title" title="Demandez votre devis" tone="light">Décrivez-nous votre projet de vide maison ou de nettoyage : nous vous répondrons dès que possible.</SectionTitle>
          <ul className="contact__cards">
            {cards.map(({ icon: Icon, label, value, href, external }, i) => {
              const inner = (<><span className="ccard__icon"><Icon aria-hidden="true" /></span><span className="ccard__txt"><small>{label}</small><strong>{value}</strong></span></>)
              return (
                <li key={label} data-reveal style={{ '--i': i }}>
                  {href ? <a className="ccard" href={href} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{inner}</a> : <div className="ccard">{inner}</div>}
                </li>
              )
            })}
          </ul>
          <div className="contact__actions" data-reveal>
            <WhatsAppButton>Écrire sur WhatsApp</WhatsAppButton>
            <Button href={business.emailHref} variant="ghost" icon={FaEnvelope}>Envoyer un e-mail</Button>
          </div>
        </div>
        <div className="contact__formwrap" data-reveal style={{ '--i': 1 }}><ContactForm /></div>
      </div>
    </section>
  )
}
