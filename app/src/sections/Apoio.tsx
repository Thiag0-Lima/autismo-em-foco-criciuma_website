import { motion } from 'framer-motion'
import { Users, Heart, MapPin, Phone } from 'lucide-react'

const supportCards = [
  {
    icon: Users,
    iconColor: 'var(--primary)',
    name: 'AMA Criciúma',
    type: 'Associação de Amigos do Autista',
    description: 'Oferece atendimento terapêutico multidisciplinar, incluindo psicologia, fonoaudiologia, terapia ocupacional e musicoterapia para crianças e adolescentes com TEA.',
    phone: '(48) 3433-XXXX',
    address: 'Rua [Endereço], Criciúma/SC',
    badge: 'Atendimento presencial',
  },
  {
    icon: Heart,
    iconColor: 'var(--accent)',
    name: 'APADEVI',
    type: 'Associação de Pais e Amigos do Deficiente Visual',
    description: 'Também atende pessoas com múltiplas deficiências, incluindo TEA. Desenvolve programas de estimulação precoce, integração social e apoio às famílias.',
    phone: '(48) 3433-XXXX',
    address: 'Criciúma/SC',
    badge: 'Múltiplas deficiências',
  },
  {
    icon: MapPin,
    iconColor: 'var(--success)',
    name: 'Centro de Referência em Autismos (Crauts)',
    type: 'Rede de Atenção Psicossocial',
    description: 'Unidade especializada que oferece diagnóstico, acompanhamento e orientação para pessoas com TEA e suas famílias, integrando a rede pública de saúde mental.',
    phone: '(48) 3461-XXXX',
    address: 'Criciúma/SC',
    badge: 'Serviço público',
  },
]

const additionalResources = [
  'Centro de Referência Especializado em Assistência Social (CREAS)',
  'Secretaria de Assistência Social de Criciúma',
  'Conselho Municipal dos Direitos da Pessoa com Deficiência',
]

export default function Apoio() {
  return (
    <section id="apoio" className="bg-white" style={{ padding: '96px 0' }}>
      <div className="container-main">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="badge">REDES DE APOIO</span>
          <h2 className="mt-4 font-['Poppins'] text-3xl md:text-4xl font-semibold text-[var(--text-primary)] tracking-tight">
            Onde Encontrar Ajuda em Criciúma
          </h2>
          <p className="mt-4 text-base text-[var(--text-secondary)] leading-relaxed max-w-2xl mx-auto">
            Conheça as organizações, profissionais e serviços públicos que oferecem acolhimento e atendimento especializado para pessoas com TEA e suas famílias na região.
          </p>
        </motion.div>

        {/* Support Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {supportCards.map((card, i) => (
            <motion.div
              key={card.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="bg-[var(--bg-light)] rounded-xl p-8 border border-[var(--border)] transition-all duration-300 hover:shadow-md hover:-translate-y-1"
            >
              <card.icon size={36} style={{ color: card.iconColor }} aria-hidden="true" />
              <h3 className="mt-5 font-['Poppins'] text-xl font-semibold text-[var(--text-primary)]">
                {card.name}
              </h3>
              <p className="mt-1 text-sm text-[var(--text-secondary)]">{card.type}</p>
              <p className="mt-4 text-base text-[var(--text-secondary)] leading-relaxed">
                {card.description}
              </p>

              <div className="mt-5 space-y-2">
                <div className="flex items-center gap-2 text-sm text-[var(--text-secondary)]">
                  <Phone size={16} aria-hidden="true" />
                  <span>{card.phone}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-[var(--text-secondary)]">
                  <MapPin size={16} aria-hidden="true" />
                  <span>{card.address}</span>
                </div>
              </div>

              <span className="inline-block mt-5 px-4 py-1.5 text-sm rounded-full bg-[var(--primary-light)] text-[var(--primary)]">
                {card.badge}
              </span>
            </motion.div>
          ))}
        </div>

        {/* Additional Resources */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="mt-16 text-center"
        >
          <h4 className="font-['Poppins'] text-lg font-semibold text-[var(--text-primary)] mb-4">
            Outros Recursos
          </h4>
          <div className="flex flex-wrap justify-center gap-3">
            {additionalResources.map((resource) => (
              <span
                key={resource}
                className="px-4 py-2 text-sm rounded-full bg-[var(--primary-light)] text-[var(--primary)] cursor-default hover:bg-[var(--primary)] hover:text-white transition-colors duration-200"
              >
                {resource}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
