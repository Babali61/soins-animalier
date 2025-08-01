import { useState } from 'react'
import './App.css'

// Import des composants
import Navbar from './components/Navbar/Navbar'
import Hero from './components/Hero/Hero'
import HomeContent from './components/HomeContent/HomeContent'
import Services from './components/Services/Services'
import Gallery from './components/Gallery/Gallery'
import Contact from './components/Contact/Contact'
import Testimonials from './components/Testimonials/Testimonials'
import Footer from './components/Footer/Footer'

function App() {
  const [activeSection, setActiveSection] = useState('accueil')

  return (
    <div className="app">
      {/* Navigation */}
      <Navbar activeSection={activeSection} setActiveSection={setActiveSection} />

      {/* Section Accueil */}
      {activeSection === 'accueil' && (
        <>
          <Hero />
          <HomeContent />
        </>
      )}

      {/* Section Services */}
      {activeSection === 'services' && <Services />}

      {/* Section Galerie */}
      {activeSection === 'galerie' && <Gallery />}

      {/* Section Contact */}
      {activeSection === 'contact' && <Contact />}

      {/* Témoignages - toujours visible */}
      <Testimonials />

      {/* Footer */}
      <Footer />
    </div>
  )
}

export default App
