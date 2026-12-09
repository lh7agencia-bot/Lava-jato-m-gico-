import { useState } from 'react';
import { Menu, MessageCircle, X } from 'lucide-react';
import { BUSINESS_INFO, buildWhatsAppUrl } from '../data/services';

const NAV_LINKS = [
  { href: '#orcamento', label: 'Orçamento' },
  { href: '#servicos', label: 'Serviços' },
  { href: '#tabela-porte', label: 'Valores' },
  { href: '#resultados', label: 'Espaço & Fotos' },
  { href: '#localizacao', label: 'Localização' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const directWhatsAppUrl = buildWhatsAppUrl(
    'Olá! Gostaria de agendar uma lavagem ou solicitar um orçamento no Jato Mágico Lava Car.'
  );

  return (
    <header className="sticky top-0 z-40 bg-[#0A0A0B]/92 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        <a
          href="#topo"
          className="text-lg sm:text-xl font-bold tracking-tight text-[#F5F5F7] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4AF37]"
        >
          {BUSINESS_INFO.brandName}
        </a>

        <nav
          aria-label="Navegação principal"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-[#A1A1AA]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-[#F5F5F7] transition-colors duration-150 whitespace-nowrap shrink-0 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4AF37]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <a
            href={directWhatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-[#0A0A0B] bg-[#D4AF37] hover:bg-[#E5C158] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
          >
            <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Agendar WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-white/15 text-[#F5F5F7] hover:bg-white/5 transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-white/10 bg-[#111114] px-4 py-4 space-y-3">
          <nav aria-label="Menu mobile" className="flex flex-col space-y-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="px-3 py-2.5 text-sm font-medium text-[#E4E4E7] hover:text-[#F5F5F7] hover:bg-white/5 rounded-lg transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <a
            href={directWhatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMobileOpen(false)}
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-[#0A0A0B] bg-[#D4AF37] hover:bg-[#E5C158] rounded-lg transition-colors"
          >
            <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Agendar no WhatsApp</span>
          </a>
        </div>
      )}
    </header>
  );
}
