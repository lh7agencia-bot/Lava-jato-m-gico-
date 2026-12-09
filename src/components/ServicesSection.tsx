import { useMemo, useState } from 'react';
import { Check, MessageCircle, Search, SlidersHorizontal } from 'lucide-react';
import {
  SERVICE_CATEGORIES,
  SERVICES,
  ServiceCategory,
  ServiceItem,
  VEHICLE_TIERS,
  VehicleTierId,
  buildWhatsAppUrl,
} from '../data/services';
import { ResilientImage } from './ResilientImage';

interface ServicesSectionProps {
  selectedTier: VehicleTierId;
  onSelectTier: (tier: VehicleTierId) => void;
}

export function ServicesSection({
  selectedTier,
  onSelectTier,
}: ServicesSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>('todos');
  const [searchTerm, setSearchTerm] = useState('');

  const activeTierObj = useMemo(
    () => VEHICLE_TIERS.find((t) => t.id === selectedTier) ?? VEHICLE_TIERS[0],
    [selectedTier]
  );

  const filteredServices = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return SERVICES.filter((service) => {
      const matchesCat =
        activeCategory === 'todos' || service.category === activeCategory;
      const matchesQuery =
        !q ||
        service.name.toLowerCase().includes(q) ||
        service.description.toLowerCase().includes(q) ||
        service.categoryLabel.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [activeCategory, searchTerm]);

  const getDisplayPrice = (service: ServiceItem): string => {
    if (service.pricingType === 'quote') {
      return 'Orçamento no WhatsApp';
    }
    if (service.tierPrices) {
      return service.tierPrices[selectedTier];
    }
    return service.basePrice ?? 'Consultar';
  };

  const getServiceWhatsAppUrl = (service: ServiceItem): string => {
    const tierText = activeTierObj.shortLabel;
    if (service.pricingType === 'quote') {
      return buildWhatsAppUrl(
        `Olá! Gostaria de solicitar um orçamento para *${service.name}* (${tierText}) no Jato Mágico Lava Car.`
      );
    }
    const priceLabel = getDisplayPrice(service);
    return buildWhatsAppUrl(
      `Olá! Gostaria de agendar *${service.name}* (${tierText} — ${priceLabel}) no Jato Mágico Lava Car.`
    );
  };

  return (
    <section id="servicos" className="py-16 lg:py-20 border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Tabela de Valores por Porte */}
        <div
          id="tabela-porte"
          className="mb-14 p-6 sm:p-8 rounded-2xl bg-[#121216] border border-white/10"
        >
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-white/10">
            <div>
              <p className="text-xs sm:text-sm font-medium text-[#E5C158]">
                Valores de Referência por Porte do Veículo
              </p>
              <h2
                className="mt-1 font-bold tracking-tight text-[#F5F5F7]"
                style={{ fontSize: 'clamp(1.5rem, 2.5vw, 2.15rem)', textWrap: 'balance' }}
              >
                Selecione o porte do seu veículo
              </h2>
              <p className="mt-2 text-sm text-[#A1A1AA] max-w-2xl">
                Carros de passeio a partir de R$ 70,00. Pickup e SUV a partir de R$ 80,00.
                Caminhonetes a partir de R$ 100,00. Escolha abaixo para atualizar a simulação de
                valores e mensagens de atendimento.
              </p>
            </div>

            <div
              role="group"
              aria-label="Selecionar porte do veículo"
              className="inline-flex flex-wrap sm:flex-nowrap items-center gap-1 p-1 rounded-xl bg-[#0A0A0B] border border-white/10 shrink-0"
            >
              {VEHICLE_TIERS.map((tier) => {
                const isActive = tier.id === selectedTier;
                return (
                  <button
                    key={tier.id}
                    type="button"
                    onClick={() => onSelectTier(tier.id)}
                    aria-pressed={isActive}
                    className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-[#D4AF37] text-[#0A0A0B] font-semibold'
                        : 'text-[#A1A1AA] hover:text-[#F5F5F7]'
                    }`}
                  >
                    {tier.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
            {VEHICLE_TIERS.map((tier) => {
              const isSelected = tier.id === selectedTier;
              return (
                <button
                  key={tier.id}
                  type="button"
                  onClick={() => onSelectTier(tier.id)}
                  className={`text-left p-5 rounded-xl border transition-colors duration-150 cursor-pointer ${
                    isSelected
                      ? 'bg-[#191814] border-[#D4AF37]/70'
                      : 'bg-[#0E0E11] border-white/10 hover:border-white/25'
                  }`}
                >
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="text-base font-semibold text-[#F5F5F7]">
                      {tier.label}
                    </span>
                    <span className="text-xs font-mono tabular-nums text-[#E5C158]">
                      {tier.startingPrice}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs text-[#A1A1AA]">{tier.examples}</p>
                  <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-xs">
                    <span className="text-[#A1A1AA]">Limpeza Simples</span>
                    <span className="font-mono tabular-nums font-semibold text-[#F5F5F7]">
                      {tier.simplesPrice}
                    </span>
                  </div>
                  <div className="mt-1.5 flex items-center justify-between text-xs">
                    <span className="text-[#A1A1AA]">Limpeza Premium</span>
                    <span className="font-mono tabular-nums text-[#E4E4E7]">
                      {tier.premiumNote}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Catálogo Completo dos 14 Serviços */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div>
            <p className="text-xs sm:text-sm font-medium text-[#E5C158]">
              Catálogo Completo · 14 Serviços Especializados
            </p>
            <h2
              className="mt-1 font-bold tracking-tight text-[#F5F5F7]"
              style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', textWrap: 'balance' }}
            >
              Lavagens, higienização e estética automotiva
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="relative">
              <Search
                className="w-4 h-4 text-[#A1A1AA] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Buscar serviço (ex: motor, farol, teto)"
                aria-label="Buscar serviço"
                className="w-full sm:w-64 pl-9 pr-3 py-2 text-sm bg-[#121216] border border-white/15 rounded-lg text-[#F5F5F7] placeholder:text-[#71717A] focus:outline-none focus:border-[#D4AF37]"
              />
            </div>
          </div>
        </div>

        {/* Filtros de Categoria */}
        <div className="flex flex-wrap items-center gap-2 mb-8">
          <span className="inline-flex items-center gap-1.5 text-xs text-[#A1A1AA] mr-2">
            <SlidersHorizontal className="w-3.5 h-3.5 text-[#D4AF37]" aria-hidden="true" />
            <span>Filtrar:</span>
          </span>
          <div
            role="tablist"
            aria-label="Filtrar serviços por categoria"
            className="flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-[#121216] border border-white/10"
          >
            {SERVICE_CATEGORIES.map((category) => {
              const isActive = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category.id)}
                  className={`px-3.5 py-1.5 text-xs sm:text-sm font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#D4AF37] text-[#0A0A0B] font-semibold'
                      : 'text-[#A1A1AA] hover:text-[#F5F5F7]'
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>
        </div>

        {filteredServices.length === 0 ? (
          <div className="p-10 rounded-xl bg-[#121216] border border-white/10 text-center">
            <p className="text-base font-medium text-[#F5F5F7]">
              Nenhum serviço encontrado para &ldquo;{searchTerm}&rdquo;.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchTerm('');
                setActiveCategory('todos');
              }}
              className="mt-4 px-4 py-2 text-xs font-semibold text-[#0A0A0B] bg-[#D4AF37] hover:bg-[#E5C158] rounded-lg transition-colors cursor-pointer"
            >
              Mostrar todos os serviços
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredServices.map((service) => {
              const displayPrice = getDisplayPrice(service);
              const isQuote = service.pricingType === 'quote';
              const waUrl = getServiceWhatsAppUrl(service);

              return (
                <article
                  key={service.id}
                  className="flex flex-col justify-between rounded-xl bg-[#121216] border border-white/10 overflow-hidden hover:border-white/25 transition-colors duration-150"
                >
                  <div>
                    {service.image && (
                      <div className="relative h-44 w-full overflow-hidden border-b border-white/10 bg-[#0A0A0B]">
                        <ResilientImage
                          src={service.image}
                          alt={service.imageAlt || service.name}
                          fallbackLabel={service.name}
                          className="w-full h-full object-cover object-center"
                        />
                        <div
                          aria-hidden="true"
                          className="absolute inset-0 bg-gradient-to-t from-[#121216]/85 via-transparent to-transparent"
                        />
                      </div>
                    )}

                    <div className="p-5 sm:p-6">
                      <p className="text-xs text-[#A1A1AA]">
                        <span className="font-mono tabular-nums text-[#E5C158]">
                          {service.index}
                        </span>
                        <span aria-hidden="true" className="mx-1.5 text-white/30">
                          ·
                        </span>
                        <span>{service.categoryLabel}</span>
                      </p>

                      <h3 className="mt-1.5 text-lg font-bold text-[#F5F5F7] tracking-tight">
                        {service.name}
                      </h3>

                      <p className="mt-2 text-sm text-[#A1A1AA] leading-relaxed">
                        {service.description}
                      </p>

                      <ul className="mt-4 space-y-1.5">
                        {service.includes.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2 text-xs text-[#D4D4D8]"
                          >
                            <Check
                              className="w-3.5 h-3.5 text-[#D4AF37] mt-0.5 shrink-0"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="px-5 pb-5 sm:px-6 sm:pb-6 pt-4 border-t border-white/10 flex flex-col gap-3">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-xs text-[#A1A1AA]">
                        {isQuote ? 'Valor' : `Para ${activeTierObj.shortLabel}`}
                      </span>
                      <span
                        className={`font-mono tabular-nums font-semibold ${
                          isQuote ? 'text-sm text-[#E5C158]' : 'text-lg text-[#F5F5F7]'
                        }`}
                      >
                        {displayPrice}
                      </span>
                    </div>

                    {service.id === 'limpeza-simples' && (
                      <p className="text-[11px] text-[#A1A1AA] font-mono tabular-nums">
                        Passeio R$ 70 · Pickup/SUV a partir de R$ 80 · Caminhonete a partir de R$
                        100
                      </p>
                    )}

                    {service.id === 'limpeza-premium' && (
                      <p className="text-[11px] text-[#A1A1AA] font-mono tabular-nums">
                        Passeio R$ 130,00 · Demais portes consultar no WhatsApp
                      </p>
                    )}

                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold rounded-lg transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37] ${
                        isQuote
                          ? 'bg-[#D4AF37] text-[#0A0A0B] hover:bg-[#E5C158]'
                          : 'bg-[#1C1C22] text-[#F5F5F7] border border-white/15 hover:bg-[#D4AF37] hover:text-[#0A0A0B] hover:border-[#D4AF37]'
                      }`}
                    >
                      <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>
                        {isQuote ? 'Solicitar Orçamento no WhatsApp' : 'Agendar no WhatsApp'}
                      </span>
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
