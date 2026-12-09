export type ServiceCategory = 'todos' | 'lavagens' | 'higienizacao' | 'protecao';

export type VehicleTierId = 'passeio' | 'pickup_suv' | 'caminhonete';

export interface VehicleTier {
  id: VehicleTierId;
  label: string;
  shortLabel: string;
  startingPrice: string;
  simplesPrice: string;
  premiumNote: string;
  examples: string;
}

export interface ServiceItem {
  id: string;
  index: string;
  name: string;
  category: Exclude<ServiceCategory, 'todos'>;
  categoryLabel: string;
  description: string;
  includes: string[];
  pricingType: 'fixed' | 'quote';
  basePrice?: string;
  tierPrices?: Record<VehicleTierId, string>;
  image?: string;
  imageAlt?: string;
  featured?: boolean;
}

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  title: string;
  subtitle: string;
  category: 'exterior' | 'interior' | 'motos_motor' | 'unidade';
  aspect: 'portrait' | 'landscape';
}

export const BUSINESS_INFO = {
  brandName: 'Jato Mágico',
  fullTitle: 'Jato Mágico | Lava Car',
  slogan: 'Cuidado total com seu carro',
  phoneDisplay: '(63) 99120-7950',
  phoneRaw: '5563991207950',
  whatsappBaseUrl: 'https://wa.me/5563991207950',
  address: 'R. Bernardino Maciel, 2136 — Setor Oeste, Paraíso do Tocantins - TO',
  cep: 'CEP 77600-000',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=R.+Bernardino+Maciel,+2136+-+Setor+Oeste,+Para%C3%ADso+do+Tocantins+-+TO',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=R.+Bernardino+Maciel,+2136+-+Vila+Oeste,+Para%C3%ADso+do+Tocantins+-+TO,+77600-000&t=&z=16&ie=UTF8&iwloc=&output=embed',
};

export function buildWhatsAppUrl(message: string): string {
  return `${BUSINESS_INFO.whatsappBaseUrl}?text=${encodeURIComponent(message)}`;
}

export const VEHICLE_TIERS: VehicleTier[] = [
  {
    id: 'passeio',
    label: 'Carros de Passeio',
    shortLabel: 'Carro de Passeio',
    startingPrice: 'R$ 70,00',
    simplesPrice: 'R$ 70,00',
    premiumNote: 'R$ 130,00',
    examples: 'Hatch, Sedan e Compactos (ex: Gol, Onix, Civic)',
  },
  {
    id: 'pickup_suv',
    label: 'Pickup e SUV',
    shortLabel: 'Pickup e SUV',
    startingPrice: 'A partir de R$ 80,00',
    simplesPrice: 'A partir de R$ 80,00',
    premiumNote: 'Consultar no WhatsApp',
    examples: 'SUVs e Pickups médias (ex: SW4, Renegade, Toro)',
  },
  {
    id: 'caminhonete',
    label: 'Caminhonetes',
    shortLabel: 'Caminhonete',
    startingPrice: 'A partir de R$ 100,00',
    simplesPrice: 'A partir de R$ 100,00',
    premiumNote: 'Consultar no WhatsApp',
    examples: 'Cabine dupla e grande porte (ex: Hilux, RAM Rampage)',
  },
];

export const SERVICE_CATEGORIES: { id: ServiceCategory; label: string }[] = [
  { id: 'todos', label: 'Todos os Serviços' },
  { id: 'lavagens', label: 'Lavagens & Planos' },
  { id: 'higienizacao', label: 'Higienização & Chassi/Motor' },
  { id: 'protecao', label: 'Polimento & Proteção' },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'limpeza-simples',
    index: '01',
    name: 'Limpeza Simples',
    category: 'lavagens',
    categoryLabel: 'Lavagem & Cera',
    description:
      'Lavagem completa interna e externa com finalização em cera protetora para manter o brilho do dia a dia.',
    includes: ['Lavagem externa segura', 'Aspiração e limpeza interna', 'Aplicação de cera'],
    pricingType: 'fixed',
    basePrice: 'R$ 70,00',
    tierPrices: {
      passeio: 'R$ 70,00',
      pickup_suv: 'A partir de R$ 80,00',
      caminhonete: 'A partir de R$ 100,00',
    },
    image: '/assets/aistudio/IMG-20261209-WA0042_34a686fa.jpg',
    imageAlt: 'Carro branco recém-lavado em frente ao Jato Mágico Lava Car',
    featured: true,
  },
  {
    id: 'limpeza-premium',
    index: '02',
    name: 'Limpeza Premium',
    category: 'lavagens',
    categoryLabel: 'Lavagem & Revitalização',
    description:
      'Limpeza completa dentro e fora com revitalização dos plásticos internos e acabamento com cera premium de alto brilho.',
    includes: [
      'Lavagem externa e interna completa',
      'Revitalização interna de painel e plásticos',
      'Cera premium de alta durabilidade',
    ],
    pricingType: 'fixed',
    basePrice: 'R$ 130,00',
    tierPrices: {
      passeio: 'R$ 130,00',
      pickup_suv: 'A partir de R$ 130,00 · Consultar porte',
      caminhonete: 'A partir de R$ 130,00 · Consultar porte',
    },
    image: '/assets/aistudio/motion_photo_5764245289075916889_97318c91.jpg',
    imageAlt: 'Interior de SUV Jeep higienizado e revitalizado no Jato Mágico',
    featured: true,
  },
  {
    id: 'limpeza-detalhada',
    index: '03',
    name: 'Limpeza Detalhada',
    category: 'lavagens',
    categoryLabel: 'Detalhamento Técnico',
    description:
      'Detalhamento interno e externo com lavagem técnica minuciosa em emblemas, frestas, rodas, caixas de roda e acabamentos.',
    includes: [
      'Lavagem técnica de emblemas e cantos',
      'Detalhamento interno minucioso',
      'Atenção a rodas, pinças e caixas de roda',
    ],
    pricingType: 'quote',
    image: '/assets/aistudio/IMG-20261209-WA0051_9fab959f.jpg',
    imageAlt: 'RAM Rampage preta fosca após limpeza detalhada na fachada do Jato Mágico',
    featured: true,
  },
  {
    id: 'limpeza-geral',
    index: '04',
    name: 'Limpeza Geral',
    category: 'lavagens',
    categoryLabel: 'Desmontagem & Restauração',
    description:
      'Higienização profunda completa: inclui lavagem de chassi, motor, desmontagem do carpete, desmontagem e higienização dos bancos.',
    includes: [
      'Lavagem de chassi e motor',
      'Desmontagem do carpete e dos bancos',
      'Higienização profunda dos bancos',
    ],
    pricingType: 'quote',
    image: '/assets/aistudio/motion_photo_5099767290251181889_1d442e9d.jpg',
    imageAlt: 'Toyota SW4 branca após limpeza geral completa no pátio do lava car',
    featured: true,
  },
  {
    id: 'polimento-tecnico',
    index: '05',
    name: 'Polimento Técnico',
    category: 'protecao',
    categoryLabel: 'Correção de Verniz',
    description:
      'Nivelamento controlado do verniz para remoção de riscos superficiais, marcas de pano, hologramas e oxidação da pintura.',
    includes: [
      'Avaliação da espessura e estado do verniz',
      'Corte, refino e lustro em etapas',
      'Brilho espelhado e profundidade de cor',
    ],
    pricingType: 'quote',
    image: '/assets/aistudio/IMG-20261209-WA0069_c6125ddf.jpg',
    imageAlt: 'Polimento técnico Jato Mágico Lava Car para devolver o brilho original do veículo',
  },
  {
    id: 'polimento-farol',
    index: '06',
    name: 'Polimento de Farol',
    category: 'protecao',
    categoryLabel: 'Lentes & Visibilidade',
    description:
      'Remoção da camada amarelada e opaca das lentes de policarbonato, devolvendo transparência, segurança noturna e estética.',
    includes: [
      'Lixamento técnico progressivo',
      'Polimento de restauração ótica',
      'Proteção UV contra novo amarelamento',
    ],
    pricingType: 'quote',
  },
  {
    id: 'lavagem-motor',
    index: '07',
    name: 'Lavagem de Motor',
    category: 'higienizacao',
    categoryLabel: 'Cofre Técnico',
    description:
      'Limpeza técnica do cofre do motor com isolamento de sensores e módulos eletrônicos, desengraxe seguro e proteção de plásticos.',
    includes: [
      'Proteção de componentes eletrônicos',
      'Remoção de poeira, barro e óleo',
      'Condicionamento sem resíduo gorduroso',
    ],
    pricingType: 'quote',
    image: '/assets/aistudio/IMG-20261209-WA0037_994406d5.jpg',
    imageAlt: 'Cofre de motor limpo e protegido após lavagem técnica no Jato Mágico',
  },
  {
    id: 'lavagem-chassi',
    index: '08',
    name: 'Lavagem de Chassi',
    category: 'higienizacao',
    categoryLabel: 'Parte Inferior',
    description:
      'Limpeza pesada na rampa para eliminar acúmulo de barro, terra vermelha e resíduos que causam corrosão na parte inferior.',
    includes: [
      'Remoção de barro e incrustações na rampa',
      'Limpeza de suspensão, escapamento e longarinas',
      'Ideal para pickups, SUVs e estrada de terra',
    ],
    pricingType: 'quote',
    image: '/assets/aistudio/motion_photo_7268682822089063822_0734d12f.jpg',
    imageAlt: 'Chassi e parte inferior do veículo limpos na rampa do Jato Mágico Lava Car',
  },
  {
    id: 'higienizacao-bancos',
    index: '09',
    name: 'Higienização a Seco dos Bancos',
    category: 'higienizacao',
    categoryLabel: 'Estofados & Couro',
    description:
      'Extração profunda de sujeira impregnada, manchas, ácaros e odores em bancos de tecido ou limpeza técnica e hidratação em couro.',
    includes: [
      'Remoção de manchas e odores',
      'Eliminação de ácaros e fungos',
      'Secagem controlada e toque limpo',
    ],
    pricingType: 'quote',
    image: '/assets/aistudio/IMG-20261209-WA0041_61459fb3.jpg',
    imageAlt: 'Comparativo Antes e Depois de higienização a seco em banco automotivo',
  },
  {
    id: 'limpeza-teto',
    index: '10',
    name: 'Limpeza de Teto',
    category: 'higienizacao',
    categoryLabel: 'Forro Interno',
    description:
      'Higienização delicada do forro de teto com método de baixa umidade, removendo manchas de gordura, poeira e marcas de uso sem descolar.',
    includes: [
      'Aplicação com baixa umidade segura',
      'Remoção de marcas escuras e manchas',
      'Preservação total da cola do forro',
    ],
    pricingType: 'quote',
  },
  {
    id: 'descontaminacao-vidros',
    index: '11',
    name: 'Descontaminação dos Vidros',
    category: 'protecao',
    categoryLabel: 'Chuva Ácida & Clareza',
    description:
      'Remoção química e física de chuva ácida, manchas minerais e película oleosa, restaurando a nitidez e o deslizamento das palhetas.',
    includes: [
      'Eliminação de manchas de chuva ácida',
      'Descontaminação de para-brisa e laterais',
      'Visibilidade nítida sob chuva e sol',
    ],
    pricingType: 'quote',
  },
  {
    id: 'vitrificacao-pintura',
    index: '12',
    name: 'Vitrificação de Pintura',
    category: 'protecao',
    categoryLabel: 'Proteção Cerâmica',
    description:
      'Revestimento cerâmico de alta resistência que cria uma camada protetora contra raios UV, seiva, fezes de aves e micro-riscos.',
    includes: [
      'Brilho intenso e efeito espelhado',
      'Alta hidrofobia e facilidade nas lavagens',
      'Blindagem contra desgaste solar',
    ],
    pricingType: 'quote',
  },
  {
    id: 'protecao-selante',
    index: '13',
    name: 'Proteção com Selante de até 1 Ano',
    category: 'protecao',
    categoryLabel: 'Longa Duração',
    description:
      'Selante sintético de alto desempenho com proteção contínua por até 1 ano, mantendo o verniz repelente à água e protegido contra raios solares.',
    includes: [
      'Proteção duradoura de até 1 ano',
      'Efeito hidrofóbico imediato',
      'Toque liso e brilho realçado',
    ],
    pricingType: 'quote',
  },
  {
    id: 'recondicionamento-plasticos',
    index: '14',
    name: 'Recondicionamento de Plásticos',
    category: 'protecao',
    categoryLabel: 'Acabamento & UV',
    description:
      'Restauração de plásticos externos e internos esbranquiçados ou ressecados pelo sol, devolvendo o tom original com proteção UV.',
    includes: [
      'Recuperação de para-choques e frisos',
      'Proteção contra ressecamento solar',
      'Acabamento seco sem atrair poeira',
    ],
    pricingType: 'quote',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'antes-depois-banco',
    src: '/assets/aistudio/IMG-20261209-WA0041_61459fb3.jpg',
    alt: 'Antes e depois de higienização de banco traseiro no Jato Mágico',
    title: 'Antes e Depois · Higienização de Bancos',
    subtitle: 'Extração profunda de manchas e devolução da cor original do estofado.',
    category: 'interior',
    aspect: 'portrait',
  },
  {
    id: 'chassi-rampa',
    src: '/assets/aistudio/motion_photo_7268682822089063822_0734d12f.jpg',
    alt: 'Chassi e parte inferior do veículo limpos na rampa do Jato Mágico Lava Car',
    title: 'Lavagem de Chassi na Rampa',
    subtitle: 'Remoção pesada de barro e proteção completa da parte inferior.',
    category: 'motos_motor',
    aspect: 'landscape',
  },
  {
    id: 'polimento-oficial',
    src: '/assets/aistudio/IMG-20261209-WA0069_c6125ddf.jpg',
    alt: 'Polimento técnico Jato Mágico Lava Car para devolver o brilho original',
    title: 'Polimento Técnico & Brilho',
    subtitle: 'Remoção de riscos superficiais e renovação da pintura.',
    category: 'exterior',
    aspect: 'portrait',
  },
  {
    id: 'sw4-patio',
    src: '/assets/aistudio/motion_photo_5099767290251181889_1d442e9d.jpg',
    alt: 'Toyota SW4 branca finalizada na baia coberta do Jato Mágico',
    title: 'Espaço Coberto · Padrão SUV e Pickups',
    subtitle: 'Atendimento protegido do sol em pátio com monitoramento 24h.',
    category: 'unidade',
    aspect: 'landscape',
  },
  {
    id: 'hilux-branca',
    src: '/assets/aistudio/IMG-20261209-WA0040_90689700.jpg',
    alt: 'Toyota Hilux branca na fachada do Jato Mágico Lava Car',
    title: 'Unidade Setor Oeste · R. Bernardino Maciel, 2136',
    subtitle: 'Fácil acesso em Paraíso do Tocantins com busca e entrega.',
    category: 'unidade',
    aspect: 'landscape',
  },
  {
    id: 'moto-fan',
    src: '/assets/aistudio/IMG-20261209-WA0039_19603b13.jpg',
    alt: 'Motocicleta Honda Fan 160 lavada no pátio do Jato Mágico',
    title: 'Espaço Interno & Lavagem de Motos',
    subtitle: 'Estrutura preparada para carros de passeio, caminhonetes e motos.',
    category: 'motos_motor',
    aspect: 'landscape',
  },
];

