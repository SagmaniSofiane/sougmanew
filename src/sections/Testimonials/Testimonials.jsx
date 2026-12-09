import { useCallback, useRef, useState } from 'react'
import { FaPlay, FaYoutube } from 'react-icons/fa'
import SectionTitle from '../../components/SectionTitle/SectionTitle.jsx'
import VideoModal from './VideoModal.jsx'
import { testimonials } from '../../data/testimonials.js'
import './Testimonials.css'

function Card({ item, onOpen }) {
  const [thumbOk, setThumbOk] = useState(true)
  return (
    <button className="tcard" onClick={(e) => onOpen(item, e.currentTarget)} aria-label={`Lire la vidéo : ${item.label}`}>
      <span className="tcard__media">
        {thumbOk && <img src={item.thumbnail} alt="" loading="lazy" width="480" height="360" onError={() => setThumbOk(false)} />}
        <span className="tcard__play" aria-hidden="true"><FaPlay /></span>
      </span>
      <span className="tcard__body">
        <strong>{item.label}</strong>
        <small>Regarder la vidéo</small>
      </span>
    </button>
  )
}

export default function Testimonials() {
  const [active, setActive] = useState(null)
  const trigger = useRef(null)
  const open = (item, el) => { trigger.current = el; setActive(item) }
  const close = useCallback(() => { setActive(null); trigger.current?.focus() }, [])

  return (
    <section id="temoignages" className="section testi" aria-labelledby="testi-title">
      <div className="wrap">
        <SectionTitle id="testi-title" title="Témoignages Clients" align="center" tone="light">La confiance de nos clients est notre plus belle récompense.</SectionTitle>
        <p className="testi__support" data-reveal style={{ '--i': 2 }}>Découvrez les témoignages de nos clients et leurs expériences avec VIDE MAISON SOUGMAHOUSE.</p>
        <ul className="testi__grid">
          {testimonials.map((t, i) => (
            <li key={t.id} className="testi__item" data-reveal style={{ '--i': i }}>
              <Card item={t} onOpen={open} />
              <a className="testi__yt" href={t.watchUrl} target="_blank" rel="noopener noreferrer"><FaYoutube aria-hidden="true" /> Regarder sur YouTube</a>
            </li>
          ))}
        </ul>
      </div>
      {active && <VideoModal item={active} onClose={close} />}
    </section>
  )
}
