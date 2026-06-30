import { Puzzle, Mail, Instagram, ExternalLink } from 'lucide-react'

const usefulLinks = [
  { label: 'Conselho Municipal dos Direitos da Pessoa com Deficiência', href: '#' },
  { label: 'Secretaria de Assistência Social de Criciúma', href: '#' },
  { label: 'Centro de Referência em Autismos (Crauts)', href: '#' },
  { label: 'Associação Brasileira de Autismo (Abra)', href: 'https://abraaz.org.br' },
]

export default function Footer() {
  return (
    <footer className="bg-[var(--bg-light)]" style={{ padding: '96px 0 64px' }}>
      <div className="container-main">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Column 1 — About */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ backgroundColor: 'var(--primary-light)' }}>
                <Puzzle size={18} style={{ color: 'var(--primary)' }} aria-hidden="true" />
              </div>
              <span className="font-['Poppins'] text-sm font-medium">TEA Criciúma</span>
            </div>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
              Projeto acadêmico da Unisul — Tubarão/SC, com foco em inclusão e apoio à comunidade neurodivergente de Criciúma.
            </p>
            <div className="mt-4 flex items-center gap-4">
              <a
                href="mailto:contato@teacriciuma.org"
                aria-label="Enviar e-mail"
                className="text-[var(--text-secondary)] hover:text-[var(--primary)] transition-colors"
              >
                <Mail size={20} aria-hidden="true" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="text-[var(--text-secondary)] hover:text-[var(--primary)] transition-colors"
              >
                <Instagram size={20} aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Column 2 — Useful Links */}
          <div>
            <h4 className="font-['Poppins'] text-lg font-semibold text-[var(--text-primary)] mb-4">
              Links Úteis
            </h4>
            <ul className="space-y-3">
              {usefulLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-[var(--text-secondary)] hover:text-[var(--primary)] transition-colors inline-flex items-center gap-1"
                  >
                    {link.label}
                    <ExternalLink size={12} aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 — Credits */}
          <div>
            <h4 className="font-['Poppins'] text-lg font-semibold text-[var(--text-primary)] mb-4">
              Créditos
            </h4>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
              Desenvolvido como projeto acadêmico na Unisul — Universidade do Sul de Santa Catarina, campus Tubarão.
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-[var(--border)] text-center">
          <p className="text-sm text-[var(--text-secondary)]">
            © {new Date().getFullYear()} TEA Criciúma. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  )
}
