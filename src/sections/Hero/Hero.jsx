import { FaMapMarkerAlt, FaPhoneAlt } from 'react-icons/fa'
import Button from '../../components/Button/Button.jsx'
import Scene from '../../components/Scene/Scene.jsx'
import { business } from '../../data/site.js'
import './Hero.css'

export default function Hero() {
  return (
    <section id="accueil" className="hero" aria-labelledby="hero-title">
      <div className="hero__bg" aria-hidden="true">
        <span className="hero__blob hero__blob--a" />
        <span className="hero__blob hero__blob--b" />
        <span className="hero__sweep" />
        <span className="hero__dot hero__dot--1" /><span className="hero__dot hero__dot--2" /><span className="hero__dot hero__dot--3" /><span className="hero__dot hero__dot--4" />
      </div>
      <div className="wrap hero__grid">
        <div className="hero__text">
          <h1 id="hero-title" data-reveal>Votre maison retrouve tout son éclat.</h1>
          <p className="hero__lead" data-reveal style={{ '--i': 1 }}>
            {business.name} vous accompagne pour le vide maison et le nettoyage de vos espaces à Bruxelles et dans ses environs.
          </p>
          <div className="hero__cta" data-reveal style={{ '--i': 2 }}>
            <Button href="#contact" size="lg">Demander un devis</Button>
            <Button href="#services" size="lg" variant="ghost">Découvrir nos services</Button>
          </div>
          <a className="hero__phone" href={business.phoneHref} data-reveal style={{ '--i': 3 }}><FaPhoneAlt aria-hidden="true" /> {business.phone}</a>
        </div>
        <div className="hero__art">
          <span className="hero__halo" aria-hidden="true" />
          <div className="hero__frame" data-reveal="image" style={{ '--i': 2 }}>
            <Scene kind="living" label="Illustration d’un salon propre et lumineux" />
          </div>
          <p className="hero__badge" data-reveal style={{ '--i': 4 }}><FaMapMarkerAlt aria-hidden="true" /> Bruxelles et ses environs</p>
        </div>
      </div>
    </section>
  )
}
