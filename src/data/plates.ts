export interface PlateGradient {
  from: string;
  to: string;
}

export interface PlateVisualPalette {
  ceramicBase: string;
  ceramicRim: string;
  ceramicInner: string;
  ceramicHighlight: string;
  fishPrimary: string;
  fishSecondary: string;
  fishStripe: string;
  roeColor: string;
  leafColor: string;
  leafDark: string;
  garnishAccent: string;
}

export interface SushiPlate {
  id: string;
  title: string;
  japaneseTitle: string;
  kanjiMark: string;
  dishName: string;
  description: string;
  chefNote: string;
  price: string;
  pieces: string;
  origin: string;
  bgGradient: PlateGradient;
  accentColor: string;
  imageSrc: string;
  styleVariant: 'salmon' | 'crimson' | 'emerald' | 'golden' | 'midnight' | 'tokyo';
  palette: PlateVisualPalette;
}

export const PLATES: SushiPlate[] = [
  {
    id: '01',
    title: 'SALMON',
    japaneseTitle: '炙りサーモン・いくら',
    kanjiMark: '鮭',
    dishName: 'Hokkaido King Salmon Omakase',
    description:
      'Wild-caught silver salmon belly gently seared over binchotan charcoal, crowned with ikura pearls and smoked yuzu kosho.',
    chefNote: 'Cured four days in Rishiri kombu to deepen ocean sweetness and silken marbling.',
    price: '¥12,800',
    pieces: '8 Pieces',
    origin: 'Shiretoko, Hokkaido',
    bgGradient: {
      from: '#D9531E',
      to: '#4A1707',
    },
    accentColor: '#FDBA74',
    imageSrc: '/images/plates/plate-01-salmon.webp',
    styleVariant: 'salmon',
    palette: {
      ceramicBase: '#272321',
      ceramicRim: '#3D3631',
      ceramicInner: '#1A1715',
      ceramicHighlight: '#6E6157',
      fishPrimary: '#F27438',
      fishSecondary: '#FF9A62',
      fishStripe: '#FFE4D1',
      roeColor: '#FF4B1F',
      leafColor: '#2D5A36',
      leafDark: '#19381F',
      garnishAccent: '#FDBA74',
    },
  },
  {
    id: '02',
    title: 'CRIMSON',
    japaneseTitle: '本鮪・大トロ三昧',
    kanjiMark: '鮪',
    dishName: 'Oma Bluefin Tuna Trilogy',
    description:
      'Soy-marinated akami, aged chutoro, and snow-marbled otoro brushed with ten-year nikiri over warm akazu red-vinegar shari.',
    chefNote: 'Served at exactly 14°C so the belly marbling dissolves instantaneously on the palate.',
    price: '¥18,500',
    pieces: '7 Pieces',
    origin: 'Oma Strait, Aomori',
    bgGradient: {
      from: '#881337',
      to: '#2B0410',
    },
    accentColor: '#FDA4AF',
    imageSrc: '/images/plates/plate-02-crimson.webp',
    styleVariant: 'crimson',
    palette: {
      ceramicBase: '#231D20',
      ceramicRim: '#3A2E34',
      ceramicInner: '#151012',
      ceramicHighlight: '#6E5863',
      fishPrimary: '#B81D38',
      fishSecondary: '#E65C73',
      fishStripe: '#FFD9DF',
      roeColor: '#991B1B',
      leafColor: '#295232',
      leafDark: '#16301C',
      garnishAccent: '#FDA4AF',
    },
  },
  {
    id: '03',
    title: 'EMERALD',
    japaneseTitle: '翡翠・真鯛と山葵',
    kanjiMark: '翠',
    dishName: 'Matcha, Avocado & Wild Madai',
    description:
      'Translucent wild sea bream, torched avocado ribbons, crisp shiso tempura, and freshly grated Izu Mazuma wasabi root.',
    chefNote: 'Finished with Uji ceremonial matcha sea salt and a single drop of cold-pressed sudachi oil.',
    price: '¥11,400',
    pieces: '8 Pieces',
    origin: 'Seto Inland Sea',
    bgGradient: {
      from: '#166534',
      to: '#042010',
    },
    accentColor: '#86EFAC',
    imageSrc: '/images/plates/plate-03-emerald.webp',
    styleVariant: 'emerald',
    palette: {
      ceramicBase: '#1F2622',
      ceramicRim: '#323E37',
      ceramicInner: '#131815',
      ceramicHighlight: '#5A7063',
      fishPrimary: '#65A30D',
      fishSecondary: '#A3E635',
      fishStripe: '#ECFCCB',
      roeColor: '#84CC16',
      leafColor: '#226B3B',
      leafDark: '#113E20',
      garnishAccent: '#86EFAC',
    },
  },
  {
    id: '04',
    title: 'GOLDEN',
    japaneseTitle: '黄金・馬糞雲丹',
    kanjiMark: '金',
    dishName: 'Rishiri Bafun Uni & Gold Leaf',
    description:
      'Kelp-fed bafun sea urchin nestled in toasted Ariake nori, crowned with 24k Kanazawa gold leaf and golden oscietra caviar.',
    chefNote: 'Harvested at dawn and presented without soy to preserve pure, custard-like salinity.',
    price: '¥22,000',
    pieces: '6 Pieces',
    origin: 'Rishiri Island, Hokkaido',
    bgGradient: {
      from: '#B45309',
      to: '#361402',
    },
    accentColor: '#FDE047',
    imageSrc: '/images/plates/plate-04-golden.webp',
    styleVariant: 'golden',
    palette: {
      ceramicBase: '#28221A',
      ceramicRim: '#443829',
      ceramicInner: '#18140F',
      ceramicHighlight: '#856B47',
      fishPrimary: '#EA8C15',
      fishSecondary: '#FBBF24',
      fishStripe: '#FEF08A',
      roeColor: '#D97706',
      leafColor: '#2F5934',
      leafDark: '#1A361E',
      garnishAccent: '#FDE047',
    },
  },
  {
    id: '05',
    title: 'MIDNIGHT',
    japaneseTitle: '漆黒・備長炭のどぐろ',
    kanjiMark: '黒',
    dishName: 'Binchotan Nodoguro & Kuro-Shari',
    description:
      'Ember-kissed blackthroat seaperch, squid-ink toasted sesame shari, translucent Toyama white shrimp, and winter black truffle.',
    chefNote: 'Brushed with glowing Kishu binchotan oak charcoal for a fleeting whisper of nocturnal smoke.',
    price: '¥16,200',
    pieces: '7 Pieces',
    origin: 'Toyama Bay',
    bgGradient: {
      from: '#1F2937',
      to: '#050507',
    },
    accentColor: '#CBD5E1',
    imageSrc: '/images/plates/plate-05-midnight.webp',
    styleVariant: 'midnight',
    palette: {
      ceramicBase: '#181B21',
      ceramicRim: '#2B313C',
      ceramicInner: '#0E1014',
      ceramicHighlight: '#5A6577',
      fishPrimary: '#E5DDD5',
      fishSecondary: '#B8ACA0',
      fishStripe: '#332C28',
      roeColor: '#1E293B',
      leafColor: '#224531',
      leafDark: '#12291C',
      garnishAccent: '#E2E8F0',
    },
  },
  {
    id: '06',
    title: 'TOKYO',
    japaneseTitle: '東京・江戸前特選',
    kanjiMark: '江戸',
    dishName: 'Grand Edomae Chef’s Tasting',
    description:
      'Our pinnacle nocturnal flight: cured kohada, tiger prawn kuruma ebi, seared otoro, bafun uni gunkan, and silken tamago castella.',
    chefNote: 'A century of Edomae preservation craft distilled into ten quiet, architectural bites.',
    price: '¥26,000',
    pieces: '10 Pieces',
    origin: 'Toyosu Auction, Tokyo',
    bgGradient: {
      from: '#1E3A8A',
      to: '#090D1F',
    },
    accentColor: '#93C5FD',
    imageSrc: '/images/plates/plate-06-tokyo.webp',
    styleVariant: 'tokyo',
    palette: {
      ceramicBase: '#1B2236',
      ceramicRim: '#2F3C5E',
      ceramicInner: '#101524',
      ceramicHighlight: '#627BB8',
      fishPrimary: '#E04F5F',
      fishSecondary: '#F59E0B',
      fishStripe: '#F8FAFC',
      roeColor: '#F97316',
      leafColor: '#25583B',
      leafDark: '#133321',
      garnishAccent: '#93C5FD',
    },
  },
];
