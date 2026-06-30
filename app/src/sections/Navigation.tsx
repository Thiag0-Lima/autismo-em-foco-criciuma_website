import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Puzzle, Menu, X, ExternalLink } from 'lucide-react'

const navLinks = [
  { label: 'Início', href: '#inicio' },
  { label: 'Sobre', href: '#sobre' },
  { label: 'Apoio', href: '#apoio' },
  { label: 'Pesquisa', href: '#pesquisa' },
  { label: 'Mapa', href: '#mapa' },
]

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  const handleLinkClick = useCallback((href: string) => {
    setMobileOpen(false)
    const el = document.querySelector(href)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }, [])

  return (
    <>
      {/* Skip Link */}
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-[9999] focus:bg-[var(--primary)] focus:text-white focus:px-4 focus:py-2 focus:rounded-md focus:font-medium"
      >
        Pular para conteúdo
      </a>

      <nav
        aria-label="Navegação principal"
        className="fixed top-0 left-0 right-0 z-[var(--z-sticky)] transition-all duration-300"
        style={{
          backgroundColor: scrolled ? 'rgba(255,255,255,0.95)' : 'transparent',
          backdropFilter: scrolled ? 'blur(12px)' : 'none',
          boxShadow: scrolled ? 'var(--shadow-sm)' : 'none',
        }}
      >
        <div className="container-main flex items-center justify-between h-[72px]">
          {/* Logo */}
          <a
            href="#inicio"
            onClick={(e) => { e.preventDefault(); handleLinkClick('#inicio') }}
            className="flex items-center gap-2 text-[var(--text-primary)] hover:opacity-80 transition-opacity"
          >
            <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ backgroundColor: 'var(--primary-light)' }}>
              <Puzzle size={18} style={{ color: 'var(--primary)' }} aria-hidden="true" />
            </div>
            <span className="font-['Poppins'] text-sm font-medium tracking-wide">TEA Criciúma</span>
          </a>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => { e.preventDefault(); handleLinkClick(link.href) }}
                className="font-['Poppins'] text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--primary)] transition-colors duration-200"
              >
                {link.label}
              </a>
            ))}
            <a
              href="https://docs.google.com/forms"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary text-sm py-2.5 px-5"
            >
              Participe
              <ExternalLink size={14} aria-hidden="true" />
            </a>
          </div>

          {/* Mobile Hamburger */}
          <button
            aria-label="Abrir menu"
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            onClick={() => setMobileOpen(true)}
            className="md:hidden p-2 text-[var(--text-primary)]"
          >
            <Menu size={24} aria-hidden="true" />
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[var(--z-overlay)] bg-white flex flex-col items-center justify-center"
          >
            <button
              aria-label="Fechar menu"
              onClick={() => setMobileOpen(false)}
              className="absolute top-5 right-5 p-2 text-[var(--text-primary)]"
            >
              <X size={24} aria-hidden="true" />
            </button>

            <div className="flex flex-col items-center gap-8">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  onClick={(e) => { e.preventDefault(); handleLinkClick(link.href) }}
                  className="font-['Poppins'] text-2xl font-semibold text-[var(--text-primary)] hover:text-[var(--primary)] transition-colors"
                >
                  {link.label}
                </motion.a>
              ))}
              <motion.a
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: navLinks.length * 0.05 }}
                href="https://docs.google.com/forms"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary mt-4"
              >
                Participe
                <ExternalLink size={18} aria-hidden="true" />
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
