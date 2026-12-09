import { ArrowDown, MapPin, MessageCircle, ShieldCheck, Truck, Users, Car } from 'lucide-react';
import { BUSINESS_INFO, buildWhatsAppUrl } from '../data/services';
import { ResilientImage } from './ResilientImage';

const PILLARS = [
  {
    icon: Users,
    title: 'Equipe Especializada',
    detail: 'Técnicas seguras para verniz, motor, estofados e plásticos internos.',
  },
  {
    icon: Truck,
    title: 'Busca e Entrega',
    detail: 'Retiramos e devolvemos seu veículo em toda Paraíso do Tocantins.',
  },
  {
    icon: ShieldCheck,
    title: 'Monitoramento 24h',
    detail: 'Pátio fechado com segurança contínua durante todo o atendimento.',
  },
  {
    icon: Car,
    title: 'Carros, Pickups & Motos',
    detail: 'Passeio a partir de R$ 70 · Pickup e SUV a partir de R$ 80.',
  },
];

export function HeroSection() {
  const heroWhatsAppUrl = buildWhatsAppUrl(
    'Olá! Vi o site do Jato Mágico Lava Car e gostaria de agendar um atendimento.'
  );

  return (
    <section id="topo" className="border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 lg:pt-14 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-between py-2">
            <div>
              <p className="text-xs sm:text-sm font-medium text-[#E5C158] tracking-wide mb-4">
                Setor Oeste · Paraíso do Tocantins - TO · Lava Jato &amp; Estética Automotiva
              </p>

              <h1
                className="font-bold tracking-tight text-[#F5F5F7] leading-[1.08] max-w-2xl"
                style={{ fontSize: 'clamp(2.25rem, 4vw, 3.75rem)', textWrap: 'balance' }}
              >
                Cuidado total com seu carro em cada detalhe.
              </h1>

              <p className="mt-5 text-base sm:text-lg text-[#A1A1AA] leading-relaxed max-w-2xl">
                Da limpeza simples com cera a partir de{' '}
                <span className="text-[#F5F5F7] font-semibold font-mono tabular-nums">
                  R$ 70,00
                </span>{' '}
                ao detalhamento técnico completo, higienização a seco, polimento e vitrificação de
                pintura. Atendimento ágil na{' '}
                <span className="text-[#E4E4E7]">R. Bernardino Maciel, 2136</span> ou com busca e
                entrega na cidade.
              </p>
            </div>

            <div className="mt-8 space-y-6">
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={heroWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm font-semibold text-[#0A0A0B] bg-[#D4AF37] hover:bg-[#E5C158] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Agendar pelo WhatsApp</span>
                </a>

                <a
                  href="#servicos"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-medium text-[#F5F5F7] bg-[#141418] hover:bg-[#1C1C22] border border-white/15 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
                >
                  <span>Ver 14 Serviços e Preços</span>
                  <ArrowDown className="w-4 h-4 text-[#D4AF37] shrink-0" aria-hidden="true" />
                </a>
              </div>

              <div className="pt-4 border-t border-white/10 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-[#A1A1AA]">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-[#D4AF37] shrink-0" aria-hidden="true" />
                  <span>{BUSINESS_INFO.address}</span>
                </span>
                <span aria-hidden="true" className="hidden sm:inline text-white/25">
                  ·
                </span>
                <span className="font-mono tabular-nums text-[#E4E4E7]">
                  {BUSINESS_INFO.phoneDisplay}
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 relative min-h-[340px] sm:min-h-[400px] lg:min-h-[440px] rounded-xl overflow-hidden border border-white/10 bg-[#121216]">
            <ResilientImage
              src="/assets/aistudio/IMG-20261209-WA0051_9fab959f.jpg"
              alt="RAM Rampage preta fosca finalizada em frente à unidade Jato Mágico Lava Car"
              fallbackLabel="Jato Mágico Lava Car — Paraíso do Tocantins"
              className="w-full h-full lg:h-full object-cover object-center"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#0A0A0B]/90 via-[#0A0A0B]/25 to-transparent"
            />
            <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
              <p className="text-xs text-[#E5C158] font-medium">
                Unidade Setor Oeste · R. Bernardino Maciel, 2136
              </p>
              <p className="mt-1 text-sm sm:text-base font-semibold text-[#F5F5F7]">
                Acabamento seguro para carros, SUVs, caminhonetes e motos
              </p>
            </div>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="p-5 rounded-xl bg-[#121216] border border-white/10 flex flex-col justify-between"
              >
                <div className="flex items-center gap-2.5 text-[#F5F5F7] font-semibold text-sm">
                  <Icon className="w-4 h-4 text-[#D4AF37] shrink-0" aria-hidden="true" />
                  <span>{pillar.title}</span>
                </div>
                <p className="mt-2 text-xs sm:text-sm text-[#A1A1AA] leading-relaxed">
                  {pillar.detail}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
