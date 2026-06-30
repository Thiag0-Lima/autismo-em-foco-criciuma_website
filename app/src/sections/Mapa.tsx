import { motion } from 'framer-motion'

export default function Mapa() {
  return (
    <section id="mapa" className="bg-white" style={{ padding: '96px 0' }}>
      <div className="container-main">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="badge">MAPA INTERATIVO</span>
          <h2 className="mt-4 font-['Poppins'] text-3xl md:text-4xl font-semibold text-[var(--text-primary)] tracking-tight">
            Localizações Úteis em Criciúma
          </h2>
          <p className="mt-4 text-base text-[var(--text-secondary)] leading-relaxed max-w-xl mx-auto">
            Encontre facilmente os pontos de apoio e atendimento na cidade.
          </p>
        </motion.div>

        {/* Map Container */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
          className="rounded-[var(--radius-lg)] overflow-hidden shadow-md border border-[var(--border)]"
          style={{ height: '480px' }}
        >
          <iframe
            title="Mapa de Criciúma com localizações úteis"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d112860.80203990975!2d-49.4524!3d-28.6784!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9521825f1a63f3af%3A0xf6c19b1e2b5e6b0!2sCrici%C3%BAma%2C%20SC!5e0!3m2!1spt-BR!2sbr!4v1700000000000!5m2!1spt-BR!2sbr"
            width="100%"
            height="100%"
            style={{ border: 0, filter: 'grayscale(0.15)' }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            aria-label="Mapa do Google Maps mostrando a cidade de Criciúma, SC"
          />
        </motion.div>

        {/* Map Fallback / Note */}
        <p className="mt-4 text-sm text-[var(--text-secondary)] text-center">
          Não consegue ver o mapa?{' '}
          <a
            href="https://www.google.com/maps/search/AMA+Criciúma+autismo"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--primary)] hover:underline"
          >
            Abrir no Google Maps
          </a>
        </p>
      </div>
    </section>
  )
}
