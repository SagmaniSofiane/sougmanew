import Navbar from './components/Navbar/Navbar.jsx'
import Footer from './components/Footer/Footer.jsx'
import MobileBar from './components/MobileBar/MobileBar.jsx'
import Hero from './sections/Hero/Hero.jsx'
import About from './sections/About/About.jsx'
import Services from './sections/Services/Services.jsx'
import Testimonials from './sections/Testimonials/Testimonials.jsx'
import VideoSection from './sections/VideoSection/VideoSection.jsx'
import Gallery from './sections/Gallery/Gallery.jsx'
import Contact from './sections/Contact/Contact.jsx'
import useReveal from './hooks/useReveal.js'

export default function App() {
  useReveal()
  return (
    <>
      <a className="skip" href="#contenu">Aller au contenu</a>
      <Navbar />
      <main id="contenu">
        <Hero />
        <About />
        <Services />
        <Testimonials />
        <VideoSection />
        <Gallery />
        <Contact />
      </main>
      <Footer />
      <MobileBar />
    </>
  )
}
