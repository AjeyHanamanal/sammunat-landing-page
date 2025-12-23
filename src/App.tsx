import Navbar from './sections/Navbar'
import Hero from './sections/Hero'
import TechStack from './sections/TechStack'
import Services from './sections/Services'
import About from './sections/About'
import CTA from './sections/CTA'
import Footer from './sections/Footer'

const App = () => {
  return (
    <div className="min-h-screen bg-dark text-white">
      <Navbar />
      <main className="pt-20">
        <Hero />
        <TechStack />
        <Services />
        <About />
        <CTA />
      </main>
      <Footer />
    </div>
  )
}

export default App

