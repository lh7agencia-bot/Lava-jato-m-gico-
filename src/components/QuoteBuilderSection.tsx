import { FormEvent, useMemo, useState } from 'react';
import { CheckCircle2, ExternalLink, MessageCircle, Truck } from 'lucide-react';
import {
  BUSINESS_INFO,
  SERVICES,
  VEHICLE_TIERS,
  VehicleTierId,
  buildWhatsAppUrl,
} from '../data/services';

export type QuoteVehicleOption = VehicleTierId | 'moto';

interface QuoteBuilderSectionProps {
  selectedTier: VehicleTierId;
  onSelectTier: (tier: VehicleTierId) => void;
  chosenServiceIds: string[];
  onToggleService: (serviceId: string) => void;
  onClearServices: () => void;
}

export function QuoteBuilderSection({
  selectedTier,
  onSelectTier,
  chosenServiceIds,
  onToggleService,
  onClearServices,
}: QuoteBuilderSectionProps) {
  const [vehicleOption, setVehicleOption] = useState<QuoteVehicleOption>(selectedTier);
  const [customerName, setCustomerName] = useState('');
  const [vehicleModel, setVehicleModel] = useState('');
  const [needsPickup, setNeedsPickup] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [readyUrl, setReadyUrl] = useState<string | null>(null);

  const effectiveVehicleOption: QuoteVehicleOption =
    vehicleOption === 'moto' ? 'moto' : selectedTier;

  const vehicleLabel = useMemo(() => {
    if (effectiveVehicleOption === 'moto') return 'Moto';
    return (
      VEHICLE_TIERS.find((t) => t.id === effectiveVehicleOption)?.label ?? 'Carro de Passeio'
    );
  }, [effectiveVehicleOption]);

  const selectedServices = useMemo(
    () => SERVICES.filter((s) => chosenServiceIds.includes(s.id)),
    [chosenServiceIds]
  );

  const handleVehicleChange = (option: QuoteVehicleOption) => {
    setVehicleOption(option);
    if (option !== 'moto') {
      onSelectTier(option);
    }
    setReadyUrl(null);
  };

  const handleToggle = (id: string) => {
    onToggleService(id);
    setFormError(null);
    setReadyUrl(null);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (selectedServices.length === 0) {
      setFormError('Selecione pelo menos um serviço para montar seu orçamento.');
      return;
    }
    if (!customerName.trim()) {
      setFormError('Informe seu nome para enviarmos o atendimento.');
      return;
    }
    setFormError(null);

    const serviceList = selectedServices.map((s) => `• ${s.name}`).join('\n');
    const lines = [
      `Olá, Jato Mágico! Gostaria de solicitar um orçamento/agendamento:`,
      `Cliente: *${customerName.trim()}*`,
      `Veículo: *${vehicleLabel}*${vehicleModel.trim() ? ` (${vehicleModel.trim()})` : ''}`,
      `Serviços selecionados:\n${serviceList}`,
      needsPickup
        ? 'Logística: *Preciso de busca e entrega na cidade*'
        : 'Logística: *Vou levar até a unidade*',
    ];

    setReadyUrl(buildWhatsAppUrl(lines.join('\n\n')));
  };

  return (
    <section id="orcamento" className="py-12 lg:py-14 border-b border-white/10 bg-[#0D0D10]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-6">
          <div>
            <p className="text-xs sm:text-sm font-medium text-[#E5C158]">
              Monte Sua Limpeza · Orçamento Direto no WhatsApp
            </p>
            <h2
              className="mt-1 font-bold tracking-tight text-[#F5F5F7]"
              style={{ fontSize: 'clamp(1.6rem, 2.8vw, 2.25rem)', textWrap: 'balance' }}
            >
              Escolha o veículo e combine os serviços desejados
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#A1A1AA] max-w-md">
            Selecione um ou mais serviços (ex: Limpeza Simples + Motor + Chassi) e envie tudo
            pronto para o WhatsApp {BUSINESS_INFO.phoneDisplay}.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
        >
          <div className="lg:col-span-8 p-5 sm:p-6 rounded-2xl bg-[#121216] border border-white/10 space-y-5">
            {/* Porte do Veículo */}
            <div>
              <span className="block text-xs font-medium text-[#E4E4E7] mb-2">
                1. Qual o porte do seu veículo?
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {[
                  { id: 'passeio' as const, label: 'Carro Passeio', sub: 'Desde R$ 70' },
                  { id: 'pickup_suv' as const, label: 'Pickup & SUV', sub: 'Desde R$ 80' },
                  { id: 'caminhonete' as const, label: 'Caminhonete', sub: 'Desde R$ 100' },
                  { id: 'moto' as const, label: 'Moto', sub: 'Sob consulta' },
                ].map((item) => {
                  const active = effectiveVehicleOption === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleVehicleChange(item.id)}
                      className={`p-3 rounded-lg border text-left transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#1D1B14] border-[#D4AF37] text-[#F5F5F7]'
                          : 'bg-[#0A0A0B] border-white/10 text-[#A1A1AA] hover:border-white/25'
                      }`}
                    >
                      <span className="block text-xs font-semibold text-[#F5F5F7]">
                        {item.label}
                      </span>
                      <span className="block mt-0.5 text-[11px] font-mono tabular-nums text-[#E5C158]">
                        {item.sub}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Seleção de Serviços */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-medium text-[#E4E4E7]">
                  2. Monte sua lista de serviços ({selectedServices.length} selecionado
                  {selectedServices.length === 1 ? '' : 's'})
                </span>
                {selectedServices.length > 0 && (
                  <button
                    type="button"
                    onClick={() => {
                      onClearServices();
                      setReadyUrl(null);
                    }}
                    className="text-xs text-[#A1A1AA] hover:text-[#F5F5F7] underline cursor-pointer"
                  >
                    Limpar seleção
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {SERVICES.map((service) => {
                  const checked = chosenServiceIds.includes(service.id);
                  const displayTag =
                    service.pricingType === 'fixed'
                      ? service.tierPrices && effectiveVehicleOption !== 'moto'
                        ? service.tierPrices[effectiveVehicleOption]
                        : service.basePrice
                      : 'Orçamento';

                  return (
                    <label
                      key={service.id}
                      className={`flex items-center justify-between gap-2 px-3 py-2.5 rounded-lg border text-xs cursor-pointer transition-colors ${
                        checked
                          ? 'bg-[#1A1812] border-[#D4AF37]/80 text-[#F5F5F7]'
                          : 'bg-[#0A0A0B] border-white/10 text-[#D4D4D8] hover:border-white/25'
                      }`}
                    >
                      <span className="flex items-center gap-2 min-w-0">
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => handleToggle(service.id)}
                          className="accent-[#D4AF37] w-4 h-4 shrink-0"
                        />
                        <span className="truncate font-medium">{service.name}</span>
                      </span>
                      <span className="font-mono tabular-nums text-[11px] text-[#E5C158] shrink-0">
                        {displayTag}
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>

            {/* Dados do Cliente */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="quote-customer-name"
                  className="block text-xs font-medium text-[#E4E4E7] mb-1.5"
                >
                  3. Seu nome *
                </label>
                <input
                  id="quote-customer-name"
                  type="text"
                  value={customerName}
                  onChange={(e) => {
                    setCustomerName(e.target.value);
                    setFormError(null);
                    setReadyUrl(null);
                  }}
                  placeholder="Ex: João Pedro"
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#0A0A0B] border border-white/15 text-[#F5F5F7] placeholder:text-[#71717A] focus:outline-none focus:border-[#D4AF37]"
                />
              </div>

              <div>
                <label
                  htmlFor="quote-vehicle-model"
                  className="block text-xs font-medium text-[#E4E4E7] mb-1.5"
                >
                  Modelo do veículo (opcional)
                </label>
                <input
                  id="quote-vehicle-model"
                  type="text"
                  value={vehicleModel}
                  onChange={(e) => {
                    setVehicleModel(e.target.value);
                    setReadyUrl(null);
                  }}
                  placeholder="Ex: Hilux Prata / Gol Branco"
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#0A0A0B] border border-white/15 text-[#F5F5F7] placeholder:text-[#71717A] focus:outline-none focus:border-[#D4AF37]"
                />
              </div>
            </div>

            <label className="flex items-center gap-3 p-3.5 rounded-lg bg-[#0A0A0B] border border-white/10 cursor-pointer">
              <input
                type="checkbox"
                checked={needsPickup}
                onChange={(e) => {
                  setNeedsPickup(e.target.checked);
                  setReadyUrl(null);
                }}
                className="accent-[#D4AF37] w-4 h-4 shrink-0"
              />
              <span className="flex items-center gap-2 text-xs sm:text-sm text-[#E4E4E7]">
                <Truck className="w-4 h-4 text-[#D4AF37] shrink-0" aria-hidden="true" />
                <span>Quero busca e entrega em Paraíso do Tocantins</span>
              </span>
            </label>
          </div>

          {/* Resumo ao Vivo + Envio */}
          <div className="lg:col-span-4 p-5 sm:p-6 rounded-2xl bg-[#121216] border border-white/10 space-y-5 lg:sticky lg:top-20">
            <div>
              <p className="text-xs text-[#E5C158] font-medium">Resumo do Pedido</p>
              <h3 className="mt-1 text-lg font-bold text-[#F5F5F7]">
                {vehicleLabel}
                {vehicleModel.trim() ? ` · ${vehicleModel.trim()}` : ''}
              </h3>
            </div>

            <div className="pt-4 border-t border-white/10">
              <p className="text-xs text-[#A1A1AA] mb-2">
                Serviços incluídos ({selectedServices.length}):
              </p>

              {selectedServices.length === 0 ? (
                <p className="text-xs text-[#71717A] py-2">
                  Marque os serviços ao lado para montar seu orçamento.
                </p>
              ) : (
                <ul className="space-y-2 max-h-56 overflow-y-auto pr-1">
                  {selectedServices.map((s) => (
                    <li
                      key={s.id}
                      className="flex items-center justify-between gap-2 text-xs text-[#E4E4E7]"
                    >
                      <span className="truncate">{s.name}</span>
                      <span className="font-mono tabular-nums text-[#E5C158] shrink-0">
                        {s.pricingType === 'fixed'
                          ? s.tierPrices && effectiveVehicleOption !== 'moto'
                            ? s.tierPrices[effectiveVehicleOption]
                            : s.basePrice
                          : 'Orçamento'}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {formError && (
              <p role="alert" className="text-xs font-medium text-amber-400">
                {formError}
              </p>
            )}

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-[#0A0A0B] bg-[#D4AF37] hover:bg-[#E5C158] rounded-lg transition-colors cursor-pointer"
            >
              <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Preparar Orçamento no WhatsApp</span>
            </button>

            {readyUrl && (
              <div className="p-4 rounded-xl bg-[#1A1812] border border-[#D4AF37]/60 space-y-3">
                <div className="flex items-start gap-2 text-xs text-[#F5F5F7]">
                  <CheckCircle2
                    className="w-4 h-4 text-[#E5C158] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>
                    Orçamento pronto com veículo e {selectedServices.length} serviço
                    {selectedServices.length === 1 ? '' : 's'}. Clique abaixo para enviar:
                  </span>
                </div>
                <a
                  href={readyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#0A0A0B] bg-[#D4AF37] hover:bg-[#E5C158] rounded-lg transition-colors"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Abrir WhatsApp {BUSINESS_INFO.phoneDisplay}</span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                </a>
              </div>
            )}

            <p className="text-[11px] text-[#71717A] leading-relaxed">
              Valores de referência: Passeio desde R$ 70 · Pickup/SUV desde R$ 80 · Caminhonete
              desde R$ 100.
            </p>
          </div>
        </form>
      </div>
    </section>
  );
}
