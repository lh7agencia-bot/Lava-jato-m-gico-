import { useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, MessageCircle, X } from 'lucide-react';
import { GALLERY_ITEMS, GalleryItem, buildWhatsAppUrl } from '../data/services';
import { ResilientImage } from './ResilientImage';

type GalleryFilter = 'todos' | GalleryItem['category'];

const GALLERY_FILTERS: { id: GalleryFilter; label: string }[] = [
  { id: 'todos', label: 'Todas as Fotos' },
  { id: 'exterior', label: 'Exterior & Pickups' },
  { id: 'interior', label: 'Interior & Bancos' },
  { id: 'motos_motor', label: 'Motor & Motos' },
  { id: 'unidade', label: 'Unidade & Serviços' },
];

export function GallerySection() {
  const [filter, setFilter] = useState<GalleryFilter>('todos');
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const visibleItems = useMemo(() => {
    if (filter === 'todos') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === filter);
  }, [filter]);

  useEffect(() => {
    if (activeIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveIndex(null);
      } else if (e.key === 'ArrowRight') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % visibleItems.length
        );
      } else if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + visibleItems.length) % visibleItems.length
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeIndex, visibleItems.length]);

  const activePhoto = activeIndex !== null ? visibleItems[activeIndex] : null;

  return (
    <section id="resultados" className="py-16 lg:py-20 border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Destaque Antes e Depois Real */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-16 p-6 sm:p-8 rounded-2xl bg-[#121216] border border-white/10">
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <p className="text-xs sm:text-sm font-medium text-[#E5C158]">
                Resultado Real de Higienização
              </p>
              <h2
                className="mt-1 font-bold tracking-tight text-[#F5F5F7]"
                style={{ fontSize: 'clamp(1.6rem, 2.8vw, 2.3rem)', textWrap: 'balance' }}
              >
                Antes e Depois na higienização a seco dos bancos
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#A1A1AA] leading-relaxed">
                Remoção profunda de manchas, sujeira impregnada e odores sem encharcar a espuma.
                Ideal tanto como serviço avulso quanto dentro da Limpeza Geral com desmontagem de
                bancos e carpete.
              </p>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6 border-t border-white/10">
                <div>
                  <p className="text-sm font-semibold text-[#F5F5F7]">
                    Higienização a Seco dos Bancos
                  </p>
                  <p className="mt-1 text-xs text-[#A1A1AA]">
                    Extração com produto específico para tecidos automotivos e hidratação para
                    couro.
                  </p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#F5F5F7]">
                    Limpeza Geral Completa
                  </p>
                  <p className="mt-1 text-xs text-[#A1A1AA]">
                    Inclui chassi, motor, desmontagem do carpete, desmontagem e higienização dos
                    bancos.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={buildWhatsAppUrl(
                  'Olá! Vi o Antes e Depois dos bancos no site e gostaria de um orçamento para Higienização a Seco dos Bancos.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 text-xs sm:text-sm font-semibold text-[#0A0A0B] bg-[#D4AF37] hover:bg-[#E5C158] rounded-lg transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Pedir Orçamento de Higienização</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <button
              type="button"
              onClick={() => {
                setFilter('todos');
                const idx = GALLERY_ITEMS.findIndex((i) => i.id === 'antes-depois-banco');
                setActiveIndex(idx >= 0 ? idx : 0);
              }}
              className="group relative min-h-[280px] rounded-xl overflow-hidden border border-white/10 bg-[#0A0A0B] text-left cursor-pointer"
            >
              <ResilientImage
                src="/assets/aistudio/IMG-20261209-WA0041_61459fb3.jpg"
                alt="Antes e depois real da higienização de banco traseiro no Jato Mágico"
                fallbackLabel="Antes e Depois — Bancos"
                className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.02]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0A0A0B]/85 via-transparent to-transparent"
              />
              <span className="absolute bottom-3 left-3 right-3 text-xs font-medium text-[#F5F5F7]">
                Comparativo Antes e Depois · Bancos
              </span>
            </button>

            <button
              type="button"
              onClick={() => {
                setFilter('todos');
                const idx = GALLERY_ITEMS.findIndex((i) => i.id === 'motor-chevrolet');
                setActiveIndex(idx >= 0 ? idx : 0);
              }}
              className="group relative min-h-[280px] rounded-xl overflow-hidden border border-white/10 bg-[#0A0A0B] text-left cursor-pointer"
            >
              <ResilientImage
                src="/assets/aistudio/IMG-20261209-WA0037_994406d5.jpg"
                alt="Cofre do motor limpo e protegido após lavagem técnica"
                fallbackLabel="Lavagem Técnica de Motor"
                className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.02]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0A0A0B]/85 via-transparent to-transparent"
              />
              <span className="absolute bottom-3 left-3 right-3 text-xs font-medium text-[#F5F5F7]">
                Lavagem Técnica de Motor · Proteção segura
              </span>
            </button>
          </div>
        </div>

        {/* Galeria Completa da Unidade */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div>
            <p className="text-xs sm:text-sm font-medium text-[#E5C158]">
              Portfólio Real em Paraíso do Tocantins
            </p>
            <h2
              className="mt-1 font-bold tracking-tight text-[#F5F5F7]"
              style={{ fontSize: 'clamp(1.6rem, 2.8vw, 2.3rem)', textWrap: 'balance' }}
            >
              Veículos atendidos no Jato Mágico
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filtrar galeria de fotos"
            className="flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[#121216] border border-white/10"
          >
            {GALLERY_FILTERS.map((item) => {
              const isActive = filter === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    setFilter(item.id);
                    setActiveIndex(null);
                  }}
                  className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#D4AF37] text-[#0A0A0B] font-semibold'
                      : 'text-[#A1A1AA] hover:text-[#F5F5F7]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {visibleItems.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className="group relative aspect-[4/5] rounded-xl overflow-hidden border border-white/10 bg-[#121216] text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
            >
              <ResilientImage
                src={item.src}
                alt={item.alt}
                fallbackLabel={item.title}
                className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0A0A0B]/92 via-[#0A0A0B]/20 to-transparent"
              />
              <span className="absolute top-3 right-3 w-8 h-8 rounded-lg bg-[#0A0A0B]/70 border border-white/15 text-[#F5F5F7] flex items-center justify-center opacity-80 group-hover:opacity-100 transition-opacity">
                <Expand className="w-4 h-4" aria-hidden="true" />
              </span>
              <div className="absolute inset-x-0 bottom-0 p-4">
                <p className="text-sm font-semibold text-[#F5F5F7] leading-snug">
                  {item.title}
                </p>
                <p className="mt-1 text-xs text-[#D4D4D8] line-clamp-2">
                  {item.subtitle}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {activePhoto && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-[#121216] border border-white/15 rounded-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/10">
              <div>
                <p className="text-sm font-semibold text-[#F5F5F7]">{activePhoto.title}</p>
                <p className="text-xs text-[#A1A1AA]">{activePhoto.subtitle}</p>
              </div>
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                aria-label="Fechar visualização"
                className="w-9 h-9 rounded-lg border border-white/15 text-[#F5F5F7] hover:bg-white/10 flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="relative bg-[#0A0A0B] flex items-center justify-center max-h-[75vh]">
              <ResilientImage
                src={activePhoto.src}
                alt={activePhoto.alt}
                fallbackLabel={activePhoto.title}
                className="max-h-[75vh] w-auto max-w-full object-contain"
              />

              {visibleItems.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex(
                        (activeIndex - 1 + visibleItems.length) % visibleItems.length
                      )
                    }
                    aria-label="Foto anterior"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-lg bg-[#0A0A0B]/80 border border-white/15 text-[#F5F5F7] hover:bg-[#1C1C22] flex items-center justify-center cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveIndex((activeIndex + 1) % visibleItems.length)}
                    aria-label="Próxima foto"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-lg bg-[#0A0A0B]/80 border border-white/15 text-[#F5F5F7] hover:bg-[#1C1C22] flex items-center justify-center cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
