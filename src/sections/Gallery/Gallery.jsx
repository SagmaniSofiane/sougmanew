import { useCallback, useRef, useState } from 'react'
import SectionTitle from '../../components/SectionTitle/SectionTitle.jsx'
import Scene from '../../components/Scene/Scene.jsx'
import Lightbox from './Lightbox.jsx'
import { gallery } from '../../data/gallery.js'
import './Gallery.css'

export default function Gallery() {
  const [index, setIndex] = useState(null)
  const trigger = useRef(null)
  const close = useCallback(() => { setIndex(null); trigger.current?.focus() }, [])
  const prev = useCallback(() => setIndex((i) => (i + gallery.length - 1) % gallery.length), [])
  const next = useCallback(() => setIndex((i) => (i + 1) % gallery.length), [])

  return (
    <section id="galerie" className="section gallery" aria-labelledby="gallery-title">
      <div className="wrap">
        <SectionTitle id="gallery-title" title="Galerie">Des intérieurs propres, dégagés et lumineux.</SectionTitle>
        <div className="gallery__grid">
          {gallery.map((g, i) => (
            <button key={g.id} className="gtile" data-reveal="image" style={{ '--i': i % 3 }} aria-label={`Agrandir : ${g.alt}`}
              onClick={(e) => { trigger.current = e.currentTarget; setIndex(i) }}>
              {g.src ? <img src={g.src} alt={g.alt} loading="lazy" width="800" height="600" /> : <Scene kind={g.scene} />}
            </button>
          ))}
        </div>
        <p className="gallery__note">Illustrations à titre indicatif : ces visuels ne représentent pas des réalisations de l’entreprise.</p>
      </div>
      {index !== null && <Lightbox item={gallery[index]} onClose={close} onPrev={prev} onNext={next} />}
    </section>
  )
}
