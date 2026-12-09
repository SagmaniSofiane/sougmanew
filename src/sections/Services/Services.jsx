import SectionTitle from '../../components/SectionTitle/SectionTitle.jsx'
import Scene from '../../components/Scene/Scene.jsx'
import { services } from '../../data/services.js'
import './Services.css'

export default function Services() {
  return (
    <section id="services" className="section services" aria-labelledby="services-title">
      <div className="wrap">
        <SectionTitle id="services-title" title="Nos services">Deux prestations pour libérer et remettre au propre votre maison.</SectionTitle>
        <div className="services__grid">
          {services.map(({ id, icon: Icon, scene, title, text }, i) => (
            <article key={id} className="service" data-reveal style={{ '--i': i }}>
              <div className="service__media">
                <Scene kind={scene} />
                <span className="service__icon"><Icon aria-hidden="true" /></span>
              </div>
              <div className="service__body">
                <h3>{title}</h3>
                <p>{text}</p>
                <a className="service__link" href="#contact">Demander un devis</a>
              </div>
            </article>
          ))}
        </div>
        <p className="services__note" data-reveal>Une autre demande ? Contactez-nous, nous étudierons votre besoin.</p>
      </div>
    </section>
  )
}
