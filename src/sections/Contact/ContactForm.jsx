import { useState } from 'react'
import Button from '../../components/Button/Button.jsx'
import { business, requestTypes } from '../../data/site.js'

const empty = { name: '', email: '', phone: '', type: '', message: '', website: '' }

function validate(v) {
  const e = {}
  if (v.name.trim().length < 2) e.name = 'Indiquez votre nom complet.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim())) e.email = 'Indiquez une adresse e-mail valide.'
  if (!/^\+?[0-9 ./-]{8,16}$/.test(v.phone.trim())) e.phone = 'Indiquez un numéro de téléphone valide (8 à 16 chiffres).'
  if (!v.type) e.type = 'Choisissez un type de demande.'
  if (v.message.trim().length < 10) e.message = 'Décrivez votre demande en quelques mots (10 caractères minimum).'
  return e
}

function Field({ id, label, error, children }) {
  return (
    <div className={`field ${error ? 'has-error' : ''}`}>
      <label htmlFor={id}>{label}</label>
      {children}
      {error && <span className="field__error" id={`${id}-err`}>{error}</span>}
    </div>
  )
}

export default function ContactForm() {
  const [v, setV] = useState(empty)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | success | error | unconfigured
  const set = (k) => (e) => setV({ ...v, [k]: e.target.value })
  const a11y = (k) => ({ 'aria-invalid': errors[k] ? 'true' : undefined, 'aria-describedby': errors[k] ? `${k}-err` : undefined })

  async function onSubmit(e) {
    e.preventDefault()
    if (v.website) return // champ piège anti-spam
    const errs = validate(v)
    setErrors(errs)
    const first = Object.keys(errs)[0]
    if (first) return document.getElementById(first)?.focus()
    if (!business.formspreeId) return setStatus('unconfigured')
    setStatus('sending')
    try {
      const res = await fetch(`https://formspree.io/f/${business.formspreeId}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ nom: v.name, email: v.email, telephone: v.phone, type_de_demande: v.type, message: v.message }),
      })
      if (!res.ok) throw new Error('Formspree')
      setStatus('success'); setV(empty)
    } catch { setStatus('error') }
  }

  return (
    <form className="cform" onSubmit={onSubmit} noValidate>
      <Field id="name" label="Nom complet" error={errors.name}><input id="name" autoComplete="name" value={v.name} onChange={set('name')} {...a11y('name')} /></Field>
      <div className="cform__row">
        <Field id="email" label="Adresse e-mail" error={errors.email}><input id="email" type="email" autoComplete="email" value={v.email} onChange={set('email')} {...a11y('email')} /></Field>
        <Field id="phone" label="Numéro de téléphone" error={errors.phone}><input id="phone" type="tel" autoComplete="tel" value={v.phone} onChange={set('phone')} {...a11y('phone')} /></Field>
      </div>
      <Field id="type" label="Type de demande" error={errors.type}>
        <select id="type" value={v.type} onChange={set('type')} {...a11y('type')}>
          <option value="">Choisir…</option>
          {requestTypes.map((o) => <option key={o}>{o}</option>)}
        </select>
      </Field>
      <Field id="message" label="Message" error={errors.message}><textarea id="message" rows="5" value={v.message} onChange={set('message')} {...a11y('message')} /></Field>
      <input className="hp" tabIndex="-1" autoComplete="off" aria-hidden="true" value={v.website} onChange={set('website')} />
      <Button size="lg" type="submit" disabled={status === 'sending'}>{status === 'sending' ? 'Envoi en cours…' : 'Envoyer ma demande'}</Button>
      <div aria-live="polite">
        {status === 'success' && <p className="notice notice--ok">Merci, votre demande a bien été envoyée. Nous vous répondrons dès que possible.</p>}
        {status === 'error' && <p className="notice notice--err">L’envoi a échoué. Réessayez, ou contactez-nous par <a href={business.whatsapp}>WhatsApp</a> ou au {business.phone}.</p>}
        {status === 'unconfigured' && <p className="notice notice--err">Le formulaire n’est pas encore activé. Contactez-nous par <a href={business.whatsapp}>WhatsApp</a> ou au {business.phone}.</p>}
      </div>
    </form>
  )
}
