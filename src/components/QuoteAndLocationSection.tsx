import { FormEvent, useMemo, useState } from 'react';
import { CheckCircle2, ExternalLink, MapPin, MessageCircle, Phone, Truck } from 'lucide-react';
import {
  BUSINESS_INFO,
  SERVICES,
  VEHICLE_TIERS,
  VehicleTierId,
  buildWhatsAppUrl,
} from '../data/services';

interface QuoteAndLocationSectionProps {
  selectedTier: VehicleTierId;
  onSelectTier: (tier: VehicleTierId) => void;
}

type QuoteVehicleOption = VehicleTierId | 'moto';

export function QuoteAndLocationSection({
  selectedTier,
  onSelectTier,
}: QuoteAndLocationSectionProps) {
  const [vehicleOption, setVehicleOption] = useState<QuoteVehicleOption>(selectedTier);
  const [chosenServiceIds, setChosenServiceIds] = useState<string[]>(['limpeza-simples']);
  const [customerName, setCustomerName] = useState('');
  const [vehicleModel, setVehicleModel] = useState('');
  const [needsPickup, setNeedsPickup] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [readyUrl, setReadyUrl] = useState<string | null>(null);

  const toggleService = (id: string) => {
    setChosenServiceIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
    setReadyUrl(null);
  };

  const vehicleLabel = useMemo(() => {
    if (vehicleOption === 'moto') return 'Moto';
    return VEHICLE_TIERS.find((t) => t.id === vehicleOption)?.label ?? 'Carro de Passeio';
  }, [vehicleOption]);

  const handleVehicleChange = (option: QuoteVehicleOption) => {
    setVehicleOption(option);
    if (option !== 'moto') {
      onSelectTier(option);
    }
    setReadyUrl(null);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!customerName.trim()) {
      setFormError('Informe seu nome para prepararmos o atendimento.');
      return;
    }
    if (chosenServiceIds.length === 0) {
      setFormError('Selecione pelo menos um serviço desejado.');
      return;
    }
    setFormError(null);

    const selectedNames = SERVICES.filter((s) => chosenServiceIds.includes(s.id)).map(
      (s) => s.name
    );

    const lines = [
      `Olá, Jato Mágico! Meu nome é *${customerName.trim()}*.`,
      `Veículo: *${vehicleLabel}*${vehicleModel.trim() ? ` (${vehicleModel.trim()})` : ''}`,
      `Serviços de interesse: *${selectedNames.join(', ')}*`,
      needsPickup
        ? 'Preciso do serviço de *Busca e entrega na cidade*.'
        : 'Vou levar o veículo até a unidade.',
    ];

    setReadyUrl(buildWhatsAppUrl(lines.join('\n')));
  };

  return (
    <section id="orcamento" className="py-16 lg:py-20 border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Construtor de Orçamento WhatsApp */}
          <div className="lg:col-span-7 p-6 sm:p-8 rounded-2xl bg-[#121216] border border-white/10">
            <p className="text-xs sm:text-sm font-medium text-[#E5C158]">
              Agendamento &amp; Orçamento Rápido
            </p>
            <h2
              className="mt-1 font-bold tracking-tight text-[#F5F5F7]"
              style={{ fontSize: 'clamp(1.5rem, 2.5vw, 2.1rem)', textWrap: 'balance' }}
            >
              Monte seu atendimento e envie no WhatsApp
            </h2>
            <p className="mt-2 text-sm text-[#A1A1AA]">
              Combine um ou mais serviços, informe o porte do veículo e gere a mensagem pronta para
              atendimento imediato no {BUSINESS_INFO.phoneDisplay}.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-6" noValidate>
              <div>
                <span className="block text-xs font-medium text-[#E4E4E7] mb-2">
                  Porte do veículo
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {[
                    { id: 'passeio' as const, label: 'Carro Passeio', sub: 'Desde R$ 70' },
                    { id: 'pickup_suv' as const, label: 'Pickup & SUV', sub: 'Desde R$ 80' },
                    { id: 'caminhonete' as const, label: 'Caminhonete', sub: 'Desde R$ 100' },
                    { id: 'moto' as const, label: 'Moto', sub: 'Sob consulta' },
                  ].map((item) => {
                    const active = vehicleOption === item.id;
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

              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-medium text-[#E4E4E7]">
                    Serviços desejados ({chosenServiceIds.length} selecionados)
                  </span>
                  {chosenServiceIds.length > 0 && (
                    <button
                      type="button"
                      onClick={() => {
                        setChosenServiceIds([]);
                        setReadyUrl(null);
                      }}
                      className="text-xs text-[#A1A1AA] hover:text-[#F5F5F7] underline cursor-pointer"
                    >
                      Limpar seleção
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-72 overflow-y-auto pr-1">
                  {SERVICES.map((service) => {
                    const checked = chosenServiceIds.includes(service.id);
                    return (
                      <label
                        key={service.id}
                        className={`flex items-center justify-between gap-2 px-3 py-2.5 rounded-lg border text-xs cursor-pointer transition-colors ${
                          checked
                            ? 'bg-[#1A1812] border-[#D4AF37]/70 text-[#F5F5F7]'
                            : 'bg-[#0A0A0B] border-white/10 text-[#D4D4D8] hover:border-white/25'
                        }`}
                      >
                        <span className="flex items-center gap-2 min-w-0">
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleService(service.id)}
                            className="accent-[#D4AF37] w-4 h-4 shrink-0"
                          />
                          <span className="truncate font-medium">{service.name}</span>
                        </span>
                        <span className="font-mono tabular-nums text-[11px] text-[#E5C158] shrink-0">
                          {service.pricingType === 'fixed'
                            ? service.basePrice
                            : 'Orçamento'}
                        </span>
                      </label>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="customer-name"
                    className="block text-xs font-medium text-[#E4E4E7] mb-1.5"
                  >
                    Seu nome *
                  </label>
                  <input
                    id="customer-name"
                    type="text"
                    value={customerName}
                    onChange={(e) => {
                      setCustomerName(e.target.value);
                      setFormError(null);
                      setReadyUrl(null);
                    }}
                    placeholder="Ex: Carlos Eduardo"
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#0A0A0B] border border-white/15 text-[#F5F5F7] placeholder:text-[#71717A] focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="vehicle-model"
                    className="block text-xs font-medium text-[#E4E4E7] mb-1.5"
                  >
                    Modelo e cor do veículo (opcional)
                  </label>
                  <input
                    id="vehicle-model"
                    type="text"
                    value={vehicleModel}
                    onChange={(e) => {
                      setVehicleModel(e.target.value);
                      setReadyUrl(null);
                    }}
                    placeholder="Ex: Hilux Branca / Onix Prata"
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
                  <span>Solicitar busca e entrega em toda Paraíso do Tocantins</span>
                </span>
              </label>

              {formError && (
                <p role="alert" className="text-xs font-medium text-amber-400">
                  {formError}
                </p>
              )}

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-[#0A0A0B] bg-[#D4AF37] hover:bg-[#E5C158] rounded-lg transition-colors cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Gerar Pedido para WhatsApp</span>
                </button>
              </div>

              {readyUrl && (
                <div className="p-4 rounded-xl bg-[#1A1812] border border-[#D4AF37]/60 space-y-3">
                  <div className="flex items-start gap-2.5 text-sm text-[#F5F5F7]">
                    <CheckCircle2
                      className="w-5 h-5 text-[#E5C158] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-semibold">Mensagem pronta para envio</p>
                      <p className="text-xs text-[#D4D4D8] mt-0.5">
                        Clique no botão abaixo para abrir a conversa no WhatsApp com todos os
                        serviços selecionados.
                      </p>
                    </div>
                  </div>
                  <a
                    href={readyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#0A0A0B] bg-[#D4AF37] hover:bg-[#E5C158] rounded-lg transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Enviar agora pelo WhatsApp {BUSINESS_INFO.phoneDisplay}</span>
                    <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              )}
            </form>
          </div>

          {/* Localização e Contato */}
          <div
            id="localizacao"
            className="lg:col-span-5 p-6 sm:p-8 rounded-2xl bg-[#121216] border border-white/10 space-y-6"
          >
            <div>
              <p className="text-xs sm:text-sm font-medium text-[#E5C158]">
                Onde Estamos
              </p>
              <h2
                className="mt-1 font-bold tracking-tight text-[#F5F5F7]"
                style={{ fontSize: 'clamp(1.4rem, 2.2vw, 1.85rem)', textWrap: 'balance' }}
              >
                Unidade Setor Oeste · Paraíso do Tocantins
              </h2>
            </div>

            <div className="space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#D4AF37] mt-1 shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-medium text-[#F5F5F7]">{BUSINESS_INFO.address}</p>
                  <p className="text-xs text-[#A1A1AA] font-mono mt-0.5">{BUSINESS_INFO.cep}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-[#D4AF37] mt-1 shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-medium text-[#F5F5F7] font-mono tabular-nums">
                    {BUSINESS_INFO.phoneDisplay}
                  </p>
                  <p className="text-xs text-[#A1A1AA] mt-0.5">
                    Atendimento direto e orçamento via WhatsApp
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Truck className="w-4 h-4 text-[#D4AF37] mt-1 shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-medium text-[#F5F5F7]">
                    Busca e entrega em toda a cidade
                  </p>
                  <p className="text-xs text-[#A1A1AA] mt-0.5">
                    Pátio com monitoramento e segurança 24h para tranquilidade total.
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-xl overflow-hidden border border-white/10 bg-[#0A0A0B] h-64">
              <iframe
                title="Mapa de localização Jato Mágico | Lava Car"
                src={BUSINESS_INFO.mapsEmbedUrl}
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href={BUSINESS_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-medium text-[#F5F5F7] bg-[#1C1C22] hover:bg-[#25252D] border border-white/15 rounded-lg transition-colors whitespace-nowrap"
              >
                <span>Abrir no Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" aria-hidden="true" />
              </a>

              <a
                href={buildWhatsAppUrl(
                  'Olá! Gostaria de confirmar a localização e horários do Jato Mágico Lava Car.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#0A0A0B] bg-[#D4AF37] hover:bg-[#E5C158] rounded-lg transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Chamar no WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
