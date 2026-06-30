import { motion } from 'framer-motion'
import { Mail, ExternalLink } from 'lucide-react'

export default function Formulario() {
  return (
    <section className="bg-[var(--primary)]" style={{ padding: '96px 0' }}>
      <div className="container-main text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="flex justify-center mb-6"
        >
          <Mail size={48} className="text-white opacity-90" aria-hidden="true" />
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-['Poppins'] text-3xl md:text-4xl font-semibold text-white tracking-tight"
        >
          Sua Voz é Importante
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-4 text-lg text-white/90 leading-relaxed max-w-2xl mx-auto"
        >
          Estamos coletando relatos e experiências da comunidade sobre o acesso a serviços de apoio ao TEA em Criciúma. Seu relato pode ajudar a melhorar os recursos disponíveis para outras famílias.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-8"
        >
          <a
            href="https://docs.google.com/forms"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-10 py-4 bg-white text-[var(--primary)] font-['Poppins'] text-[15px] font-semibold rounded-full transition-all duration-200 hover:shadow-lg hover:scale-[1.02]"
          >
            Preencher o Formulário
            <ExternalLink size={18} aria-hidden="true" />
          </a>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-4 text-sm text-white/70"
        >
          Leva apenas 5 minutos. Seus dados serão tratados de forma anônima e confidencial.
        </motion.p>
      </div>
    </section>
  )
}
