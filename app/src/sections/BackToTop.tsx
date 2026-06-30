import { useState, useEffect } from 'react'
import { ArrowUp } from 'lucide-react'

export default function BackToTop() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 400)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleClick = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <button
      onClick={handleClick}
      aria-label="Voltar ao topo da página"
      className="fixed bottom-6 right-6 z-[var(--z-sticky)] w-12 h-12 rounded-full flex items-center justify-center text-white transition-all duration-300 hover:scale-105"
      style={{
        backgroundColor: visible ? 'var(--primary)' : 'transparent',
        opacity: visible ? 1 : 0,
        pointerEvents: visible ? 'auto' : 'none',
        boxShadow: visible ? 'var(--shadow-md)' : 'none',
      }}
      onMouseEnter={(e) => { if (visible) e.currentTarget.style.backgroundColor = 'var(--accent)' }}
      onMouseLeave={(e) => { if (visible) e.currentTarget.style.backgroundColor = 'var(--primary)' }}
    >
      <ArrowUp size={20} aria-hidden="true" />
    </button>
  )
}
