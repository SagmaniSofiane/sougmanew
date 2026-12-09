import { useEffect, useRef } from 'react'
import { FaTimes, FaYoutube } from 'react-icons/fa'

export default function VideoModal({ item, onClose }) {
  const box = useRef(null)
  const closeBtn = useRef(null)

  useEffect(() => {
    closeBtn.current?.focus()
    document.body.style.overflow = 'hidden'
    const onKey = (e) => {
      if (e.key === 'Escape') return onClose()
      if (e.key !== 'Tab') return
      const f = [...box.current.querySelectorAll('button, a[href], iframe')]
      const first = f[0], last = f[f.length - 1]
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
    }
    window.addEventListener('keydown', onKey)
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = '' }
  }, [onClose])

  return (
    <div className="vmodal" role="dialog" aria-modal="true" aria-label={`${item.label}, vidéo`} onClick={onClose}>
      <div className="vmodal__box" ref={box} onClick={(e) => e.stopPropagation()}>
        <button ref={closeBtn} className="vmodal__close" aria-label="Fermer la vidéo" onClick={onClose}><FaTimes aria-hidden="true" /></button>
        <div className="vmodal__player">
          <iframe src={item.embedUrl} title={`${item.label} : vidéo YouTube`} allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" />
        </div>
        <a className="vmodal__yt" href={item.watchUrl} target="_blank" rel="noopener noreferrer"><FaYoutube aria-hidden="true" /> La vidéo ne s’affiche pas ? Regarder sur YouTube</a>
      </div>
    </div>
  )
}
