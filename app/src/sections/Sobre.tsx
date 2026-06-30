import { motion } from 'framer-motion'
import { Puzzle, Heart, BookOpen } from 'lucide-react'

const cards = [
  {
    icon: Puzzle,
    iconColor: 'var(--primary)',
    iconBg: 'var(--primary-light)',
    title: 'Um Espectro, Infinitas Possibilidades',
    text: 'O TEA se manifesta de formas diferentes em cada pessoa. Algumas características incluem diferenças na comunicação social, padrões de comportamento repetitivos e interesses específicos intensos. Cada traço é parte do que torna a pessoa única.',
  },
  {
    icon: Heart,
    iconColor: 'var(--accent)',
    iconBg: 'rgba(242,160,126,0.15)',
    title: 'Inclusão Começa com o Entendimento',
    text: 'A inclusão de pessoas com TEA em escolas, locais de trabalho e espaços sociais beneficia toda a sociedade. Com apoio adequado, estratégias de comunicação visual e ambientes sensorialmente amigáveis, todos podem participar plenamente.',
  },
  {
    icon: BookOpen,
    iconColor: 'var(--success)',
    iconBg: 'rgba(76,175,125,0.15)',
    title: 'Direitos Garantidos por Lei',
    text: 'No Brasil, a Lei Berenice Piana (12.764/2012) garante às pessoas com TEA acesso a diagnóstico precoce, tratamento, educação inclusiva e proteção social. Em Criciúma, políticas municipais fortalecem esses direitos.',
  },
]

export default function Sobre() {
  return (
    <section id="sobre" className="bg-[var(--bg-light)]" style={{ padding: '96px 0' }}>
      <div className="container-main" id="conteudo">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="badge">SOBRE O TEA</span>
          <h2 className="mt-4 font-['Poppins'] text-3xl md:text-4xl font-semibold text-[var(--text-primary)] tracking-tight">
            Entendendo o Autismo
          </h2>
          <p className="mt-4 text-base text-[var(--text-secondary)] leading-relaxed max-w-2xl mx-auto">
            O Transtorno do Espectro Autista é uma condição de neurodesenvolvimento que afeta a forma como uma pessoa percebe o mundo, se comunica e interage com outros. Cada pessoa autista é única — por isso usamos a palavra "espectro".
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {cards.map((card, i) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="card-base"
            >
              <div
                className="w-14 h-14 rounded-xl flex items-center justify-center mb-5"
                style={{ backgroundColor: card.iconBg }}
              >
                <card.icon size={28} style={{ color: card.iconColor }} aria-hidden="true" />
              </div>
              <h3 className="font-['Poppins'] text-xl font-semibold text-[var(--text-primary)] mb-3">
                {card.title}
              </h3>
              <p className="text-base text-[var(--text-secondary)] leading-relaxed">
                {card.text}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
