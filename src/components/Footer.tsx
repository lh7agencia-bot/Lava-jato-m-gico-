import { BUSINESS_INFO } from '../data/services';

export function Footer() {
  return (
    <footer className="bg-[#0A0A0B] py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <p className="text-base font-bold text-[#F5F5F7]">{BUSINESS_INFO.fullTitle}</p>
          <p className="mt-1 text-xs text-[#A1A1AA]">
            {BUSINESS_INFO.address} · <span className="font-mono">{BUSINESS_INFO.phoneDisplay}</span>
          </p>
        </div>

        <nav aria-label="Links do rodapé" className="flex flex-wrap items-center gap-5 text-xs text-[#A1A1AA]">
          <a href="#servicos" className="hover:text-[#F5F5F7] transition-colors">
            Serviços
          </a>
          <a href="#tabela-porte" className="hover:text-[#F5F5F7] transition-colors">
            Tabela por Porte
          </a>
          <a href="#resultados" className="hover:text-[#F5F5F7] transition-colors">
            Resultados
          </a>
          <a href="#orcamento" className="hover:text-[#F5F5F7] transition-colors">
            Orçamento
          </a>
          <a href="#localizacao" className="hover:text-[#F5F5F7] transition-colors">
            Localização
          </a>
        </nav>

        <p className="text-xs text-[#71717A]">
          © {new Date().getFullYear()} {BUSINESS_INFO.brandName} Lava Car
        </p>
      </div>
    </footer>
  );
}
