import { ExternalLink, MapPin, MessageCircle, Phone, Truck } from 'lucide-react';
import { BUSINESS_INFO, buildWhatsAppUrl } from '../data/services';

export function LocationSection() {
  return (
    <section id="localizacao" className="py-12 lg:py-16 border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch p-6 sm:p-8 rounded-2xl bg-[#121216] border border-white/10">
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            <div>
              <p className="text-xs sm:text-sm font-medium text-[#E5C158]">
                Onde Estamos
              </p>
              <h2
                className="mt-1 font-bold tracking-tight text-[#F5F5F7]"
                style={{ fontSize: 'clamp(1.4rem, 2.2vw, 1.9rem)', textWrap: 'balance' }}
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
                    Pátio fechado com monitoramento e segurança 24h.
                  </p>
                </div>
              </div>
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

          <div className="lg:col-span-7 rounded-xl overflow-hidden border border-white/10 bg-[#0A0A0B] min-h-[260px] lg:min-h-full">
            <iframe
              title="Mapa de localização Jato Mágico | Lava Car"
              src={BUSINESS_INFO.mapsEmbedUrl}
              className="w-full h-full min-h-[260px] border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
