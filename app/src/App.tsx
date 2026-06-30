import Navigation from './sections/Navigation'
import Hero from './sections/Hero'
import Sobre from './sections/Sobre'
import Apoio from './sections/Apoio'
import Pesquisa from './sections/Pesquisa'
import Formulario from './sections/Formulario'
import Mapa from './sections/Mapa'
import Footer from './sections/Footer'
import BackToTop from './sections/BackToTop'

export default function App() {
  return (
    <div>
      <Navigation />
      <main>
        <Hero />
        <Sobre />
        <Apoio />
        <Pesquisa />
        <Formulario />
        <Mapa />
      </main>
      <Footer />
      <BackToTop />
    </div>
  )
}
