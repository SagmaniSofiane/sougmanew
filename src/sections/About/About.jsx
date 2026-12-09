import { FaCheck } from 'react-icons/fa'
import Scene from '../../components/Scene/Scene.jsx'
import './About.css'

const points = [
  'Un contact direct par téléphone, WhatsApp ou e-mail',
  'Une demande de devis simple',
  'Une intervention à Bruxelles et dans ses environs',
]

export default function About() {
  return (
    <section id="apropos" className="section about" aria-labelledby="about-title">
      <div className="wrap about__grid">
        <div className="about__art">
          <span className="about__circle" aria-hidden="true" />
          <div className="about__main" data-reveal="image"><Scene kind="empty" label="Illustration d’une pièce vide et lumineuse" /></div>
          <div className="about__small" data-reveal="image" style={{ '--i': 2 }}><Scene kind="windows" label="Illustration de fenêtres propres" /></div>
        </div>
        <div className="about__text">
          <h2 id="about-title" data-reveal>Un espace propre, un nouveau départ.</h2>
          <p data-reveal style={{ '--i': 1 }}>VIDE MAISON SOUGMAHOUSE est une entreprise bruxelloise dédiée au vide maison et au nettoyage de maison.</p>
          <p data-reveal style={{ '--i': 2 }}>Que vous deviez libérer un logement ou le remettre au propre, nous nous occupons de ces étapes pour vous permettre d’avancer plus sereinement. Décrivez-nous votre situation : nous reviendrons vers vous pour en discuter.</p>
          <ul className="about__list">
            {points.map((p, i) => <li key={p} data-reveal style={{ '--i': i + 3 }}><FaCheck aria-hidden="true" /> {p}</li>)}
          </ul>
        </div>
      </div>
    </section>
  )
}
