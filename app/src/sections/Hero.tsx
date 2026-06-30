import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'

export default function Hero() {
  const [showScroll, setShowScroll] = useState(true)

  useEffect(() => {
    const handleScroll = () => {
      setShowScroll(window.scrollY < 100)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleCtaClick = (e: React.MouseEvent) => {
    e.preventDefault()
    const el = document.querySelector('#apoio')
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center bg-white"
      style={{ paddingTop: '120px', paddingBottom: '96px' }}
    >
      <div className="container-main w-full">
        <div className="flex flex-col-reverse md:flex-row items-center gap-12 lg:gap-16">
          {/* Text Column */}
          <div className="flex-1 max-w-xl text-center md:text-left">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="font-['Poppins'] text-4xl md:text-5xl font-bold leading-tight text-[var(--text-primary)] tracking-tight"
            >
              Você não está sozinho no espectro
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mt-4 text-lg text-[var(--text-secondary)] leading-relaxed max-w-md mx-auto md:mx-0"
            >
              Conectando famílias, educadores e a comunidade de Criciúma com informações, recursos e redes de apoio ao Transtorno do Espectro Autista.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="mt-8"
            >
              <a
                href="#apoio"
                onClick={handleCtaClick}
                className="btn-primary"
              >
                Encontre apoio
                <ChevronDown size={18} aria-hidden="true" />
              </a>
            </motion.div>
          </div>

          {/* Illustration Column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex-shrink-0"
          >
            <img
              src="/hero-illustration.png"
              alt="Ilustração de pessoas em círculo de apoio com peças de quebra-cabeça simbolizando o espectro autista"
              className="w-72 md:w-96 lg:w-[480px] h-auto"
              loading="eager"
            />
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: showScroll ? 1 : 0 }}
        transition={{ duration: 0.4, delay: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        aria-hidden="true"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown size={24} className="text-[var(--text-secondary)]" />
        </motion.div>
      </motion.div>
    </section>
  )
}
