import { motion, useInView } from 'framer-motion'
import { useRef, useEffect, useState } from 'react'
import { BarChart3 } from 'lucide-react'

interface CounterProps {
  target: string
  duration?: number
}

function Counter({ target, duration = 1.5 }: CounterProps) {
  const [count, setCount] = useState('0')
  const ref = useRef<HTMLSpanElement>(null)
  const isInView = useInView(ref, { once: true, amount: 0.5 })

  useEffect(() => {
    if (!isInView) return

    const numericValue = parseFloat(target.replace(/[^0-9.]/g, ''))
    const prefix = target.match(/^[^0-9]*/)?.[0] || ''
    const suffix = target.match(/[^0-9.]*$/)?.[0] || ''
    const hasDecimal = target.includes('.')

    const startTime = performance.now()

    const animate = (currentTime: number) => {
      const elapsed = (currentTime - startTime) / 1000
      const progress = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      const current = numericValue * eased

      if (hasDecimal) {
        setCount(`${prefix}${current.toFixed(1)}${suffix}`)
      } else {
        setCount(`${prefix}${Math.round(current).toLocaleString('pt-BR')}${suffix}`)
      }

      if (progress < 1) {
        requestAnimationFrame(animate)
      } else {
        setCount(target)
      }
    }

    requestAnimationFrame(animate)
  }, [isInView, target, duration])

  return <span ref={ref}>{count}</span>
}

const stats = [
  {
    number: '1 em 36',
    numeric: '1',
    label: 'crianças no Brasil estão no espectro autista',
    source: 'Fonte: Ministério da Saúde, 2023',
    color: 'var(--primary)',
  },
  {
    number: '~3.000',
    numeric: '3000',
    label: 'pessoas estimadas com TEA em Criciúma, considerando a prevalência nacional',
    source: 'Estimativa baseada em dados do IBGE/Ministério da Saúde',
    color: 'var(--accent)',
  },
  {
    number: '80%',
    numeric: '80%',
    label: 'dos casos podem ser identificados antes dos 3 anos de idade com triagem adequada',
    source: 'Fonte: Academia Americana de Pediatria',
    color: 'var(--success)',
  },
]

export default function Pesquisa() {
  return (
    <section id="pesquisa" className="bg-[var(--bg-light)]" style={{ padding: '96px 0' }}>
      <div className="container-main">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="badge">DADOS E PESQUISA</span>
          <h2 className="mt-4 font-['Poppins'] text-3xl md:text-4xl font-semibold text-[var(--text-primary)] tracking-tight">
            O Autismo em Números
          </h2>
          <p className="mt-4 text-base text-[var(--text-secondary)] leading-relaxed max-w-xl mx-auto">
            Dados que mostram a relevância do tema em nossa comunidade e no país.
          </p>
        </motion.div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="relative card-base text-center overflow-hidden"
            >
              <BarChart3
                size={32}
                className="absolute top-6 right-6"
                style={{ color: stat.color, opacity: 0.3 }}
                aria-hidden="true"
              />
              <div
                className="font-['Poppins'] text-5xl font-bold"
                style={{ color: stat.color }}
              >
                <Counter target={stat.number} />
              </div>
              <p className="mt-4 text-base text-[var(--text-secondary)] leading-relaxed">
                {stat.label}
              </p>
              <p className="mt-3 text-sm text-[var(--text-secondary)] italic">
                {stat.source}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Research Context */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="mt-16 max-w-3xl mx-auto text-center"
        >
          <h3 className="font-['Poppins'] text-xl font-semibold text-[var(--text-primary)] mb-4">
            Por Que Isso Importa?
          </h3>
          <p className="text-base text-[var(--text-secondary)] leading-relaxed">
            Criciúma, como cidade de médio porte em Santa Catarina, enfrenta desafios no acesso ao diagnóstico precoce e na continuidade do atendimento terapêutico. A falta de profissionais especializados e a demanda crescente pelos serviços da AMA e outras instituições mostram a urgência de fortalecer a rede de apoio local.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
