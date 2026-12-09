import './VideoPlayer.css'

// Lecture manuelle uniquement : aucun autoplay.
export default function VideoPlayer({ src, title }) {
  return (
    <div className="video">
      <iframe src={src} title={title} loading="lazy" allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" />
    </div>
  )
}
