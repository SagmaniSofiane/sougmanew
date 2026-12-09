import { useEffect, useRef } from 'react'
import Scene from '../../components/Scene/Scene.jsx'

export default function Lightbox({ item, onClose, onPrev, onNext }) {
  const closeRef = useRef(null)
  useEffect(() => {
    closeRef.current?.focus()
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft') onPrev()
      if (e.key === 'ArrowRight') onNext()
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = '' }
  }, [onClose, onPrev, onNext])

  return (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label={item.alt} onClick={onClose}>
      <div className="lightbox__img" onClick={(e) => e.stopPropagation()}>
        {item.src ? <img src={item.src} alt={item.alt} /> : <Scene kind={item.scene} label={item.alt} />}
      </div>
      <button ref={closeRef} className="lightbox__btn lightbox__close" aria-label="Fermer" onClick={(e) => { e.stopPropagation(); onClose() }}>×</button>
      <button className="lightbox__btn lightbox__prev" aria-label="Image précédente" onClick={(e) => { e.stopPropagation(); onPrev() }}>‹</button>
      <button className="lightbox__btn lightbox__next" aria-label="Image suivante" onClick={(e) => { e.stopPropagation(); onNext() }}>›</button>
    </div>
  )
}
