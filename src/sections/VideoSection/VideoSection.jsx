import SectionTitle from '../../components/SectionTitle/SectionTitle.jsx'
import VideoPlayer from '../../components/VideoPlayer/VideoPlayer.jsx'
import { business } from '../../data/site.js'
import './VideoSection.css'

export default function VideoSection() {
  return (
    <section id="video" className="section videosec" aria-labelledby="video-title">
      <div className="wrap videosec__inner">
        <SectionTitle id="video-title" title="Notre activité en vidéo" align="center">Découvrez VIDE MAISON SOUGMAHOUSE en vidéo, puis contactez-nous pour parler de votre projet.</SectionTitle>
        <div data-reveal style={{ '--i': 2 }}>
          <VideoPlayer src={business.video} title="Vidéo de présentation de VIDE MAISON SOUGMAHOUSE" />
        </div>
      </div>
    </section>
  )
}
