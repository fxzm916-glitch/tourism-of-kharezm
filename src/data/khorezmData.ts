const ASSET_BASE = `${import.meta.env.BASE_URL}src/assets/images`;

export const IMAGES = {
  ichanQala: `${ASSET_BASE}/khiva_ichan_qala_panorama_1797316725051.jpg`,
  kaltaMinor: `${ASSET_BASE}/khiva_kalta_minor_1797316725069.jpg`,
  jumaMosque: `${ASSET_BASE}/khiva_juma_mosque_1797316723559.jpg`,
  toshHovli: `${ASSET_BASE}/khiva_tosh_hovli_1797316726944.jpg`,
  islamKhoja: `${ASSET_BASE}/khiva_islam_khoja_1797316725849.jpg`,
  ayazKala: `${ASSET_BASE}/khorezm_oasis_citadel_1797316728273.jpg`,
} as const;

export interface SectionAnchor {
  id: string;
  label: string;
  shortLabel: string;
  index: string;
}

export const SECTION_ANCHORS: SectionAnchor[] = [
  { id: 'hero', label: 'Bosh sahifa', shortLabel: 'Kirish', index: '00' },
  { id: 'oqim', label: 'Xorijiy turistlar oqimi', shortLabel: 'Oqim', index: '01' },
  { id: 'ichki-turizm', label: 'Ichki turizm', shortLabel: 'Ichki', index: '02' },
  { id: 'infratuzilma', label: 'Joylashtirish vositalari (2024–2026)', shortLabel: 'Infratuzilma', index: '03' },
  { id: 'sigim', label: 'Sig‘im va yulduzli toifalar', shortLabel: 'Sig‘im', index: '04' },
  { id: 'reyestrlar', label: 'Kataloglar, brendlar va reyestrlar', shortLabel: 'Reyestr', index: '05' },
  { id: 'istiqbol', label: '2026-yil maqsadli ko‘rsatkichlari (PQ-394)', shortLabel: '2026 Reja', index: '06' },
  { id: 'manzillar', label: 'Turistik manzillar galereyasi', shortLabel: 'Manzillar', index: '07' },
  { id: 'xulosalar', label: 'Xulosalar va manbalar', shortLabel: 'Xulosalar', index: '08' },
];

export interface HeroSlide {
  id: string;
  image: string;
  title: string;
  location: string;
  caption: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'ichan-qala',
    image: IMAGES.ichanQala,
    title: 'Ichan-Qal’a tungi panoramasi',
    location: 'Xiva shahri · YuNESKO merosi',
    caption: 'Qadimiy qal’a devorlari va firuza minoralar Xorazm turizmining bosh ramzi.',
  },
  {
    id: 'ayaz-kala',
    image: IMAGES.ayazKala,
    title: 'Qadimgi Xorazm qal’alari',
    location: 'Xorazm vohasi · Tarixiy qo‘rg‘on',
    caption: 'Ikki ming yillik me’moriy qatlamlar va sahro ufqining uyg‘unligi.',
  },
  {
    id: 'tosh-hovli',
    image: IMAGES.toshHovli,
    title: 'Tosh-Hovli saroy hovlisi',
    location: 'Xiva · XIX asr me’morchiligi',
    caption: 'Firuza koshinlar va o‘ymakor yog‘och ustunlar bilan bezatilgan xon saroyi.',
  },
];

export interface HeroKpi {
  id: string;
  targetSection: string;
  label: string;
  value: number;
  decimals: number;
  suffix: string;
  meta: string;
  delta: string;
}

export const HERO_KPIS: HeroKpi[] = [
  {
    id: 'foreign-2025',
    targetSection: 'oqim',
    label: 'Xorijiy turistlar (2025 yan–avg)',
    value: 1498.2,
    decimals: 1,
    suffix: ' ming',
    meta: '2026 rejasi: 1 800 ming (PQ-394)',
    delta: '154,6% o‘sish sur’ati',
  },
  {
    id: 'facilities-2026',
    targetSection: 'infratuzilma',
    label: 'Joylashtirish obyektlari (2026 1-yan.)',
    value: 286,
    decimals: 0,
    suffix: ' ta',
    meta: '3 661 xona · 8 015 o‘rin',
    delta: '+43 obyekt (2024 ga nisbatan)',
  },
  {
    id: 'domestic-2024',
    targetSection: 'ichki-turizm',
    label: 'Ichki turistlar (2024 yakuni)',
    value: 986,
    decimals: 0,
    suffix: ' ming',
    meta: '2026 rejasi: 5 000 ming (PQ-394)',
    delta: '101,5% bajarildi',
  },
  {
    id: 'providers-2025',
    targetSection: 'reyestrlar',
    label: 'Xizmat subyektlari va brendlar',
    value: 398,
    decimals: 0,
    suffix: ' ta',
    meta: 'Mercure Khiva (Accor) + 6 yulduzli reyestr',
    delta: '+29 subyekt o‘sish',
  },
];

export const HERO_QUICK_METRICS = [
  { label: '2026 jami o‘rinlar fondi', value: '8 015 ta' },
  { label: '2026 jami xonalar fondi', value: '3 661 ta' },
  { label: 'Oilaviy mehmon uylari (53,1%)', value: '152 ta' },
  { label: 'Mehmonxonalar (2026)', value: '80 ta' },
  { label: '2026 eksport rejasi (PQ-394)', value: '700 mln $' },
  { label: 'Ilk xalqaro brend (4★)', value: 'Mercure Khiva' },
];

// 1. Xorijiy turistlar oqimi
export const FOREIGN_FLOW_ANNUAL = [
  { period: '2023-yil', tourists: 564.7, growthIndex: 100, note: 'Bazaviy yil' },
  { period: '2024-yil', tourists: 1136.9, growthIndex: 201.3, note: '201,3% (2,01 barobar)' },
];

export const FOREIGN_FLOW_8M = [
  { period: '2024 yan–avg', tourists: 968.8, growthIndex: 100, note: 'Mos davr (8 oy)' },
  { period: '2025 yan–avg', tourists: 1498.2, growthIndex: 154.6, note: '+54,6% o‘sish' },
];

export const FOREIGN_FLOW_COMBINED = [
  { period: '2023 (yil)', annual: 564.7, eightMonth: null as number | null, label: '2023-yil to‘liq' },
  { period: '2024 (8 oy)', annual: null as number | null, eightMonth: 968.8, label: '2024 yanvar–avgust' },
  { period: '2024 (yil)', annual: 1136.9, eightMonth: null as number | null, label: '2024-yil to‘liq' },
  { period: '2025 (8 oy)', annual: null as number | null, eightMonth: 1498.2, label: '2025 yanvar–avgust' },
];

// 2. Ichki turizm
export const DOMESTIC_TOURISM_2024 = {
  plan: 971,
  actual: 986,
  fulfillmentPct: 101.5,
  surplus: 15,
  target2026: 5000,
  sourceNote: 'Manba: 2024-yil PDF, 8-bet; 2025-yil PDF, 8-bet; 2026-yil rejasi — PQ-394 (LEX.UZ).',
  data2025Note:
    '2025-yil yanvar–avgust hisobotida Xorazm viloyati bo‘yicha ichki turizm qatori mavjud, biroq o‘qilgan matn nusxasida raqamlar to‘liq aks etmagan. Ma’lumotlar aniqligi tamoyiliga ko‘ra taxminiy qiymatlar kiritilmagan.',
};

// 3. Joylashtirish vositalari (2024 yakuni, 2025 1-sentabr, 2026 1-yanvar)
export interface AccommodationCategory {
  id: string;
  name: string;
  shortName: string;
  group: 'mehmonxona' | 'oilaviy' | 'xostel' | 'sanatoriy' | 'boshqa';
  objects2024: number | null;
  rooms2024: number | null;
  beds2024: number | null;
  objects2025: number | null;
  rooms2025: number | null;
  beds2025: number | null;
  objects2026: number | null;
  rooms2026: number | null;
  beds2026: number | null;
  share2026ObjectsPct: number | null;
  color: string;
}

export const ACCOMMODATION_DATA: AccommodationCategory[] = [
  {
    id: 'hotels',
    name: 'Mehmonxonalar va shunga o‘xshash obyektlar (apart, butik, motel, SPA)',
    shortName: 'Mehmonxonalar',
    group: 'mehmonxona',
    objects2024: 66,
    rooms2024: 2017,
    beds2024: 3947,
    objects2025: 74,
    rooms2025: 2363,
    beds2025: 4726,
    objects2026: 80,
    rooms2026: 2488,
    beds2026: 4988,
    share2026ObjectsPct: 28.0,
    color: '#58493E',
  },
  {
    id: 'guesthouses',
    name: 'Oilaviy mehmon uylari',
    shortName: 'Oilaviy mehmon uylari',
    group: 'oilaviy',
    objects2024: 126,
    rooms2024: 425,
    beds2024: 1069,
    objects2025: 140,
    rooms2025: 485,
    beds2025: 1197,
    objects2026: 152,
    rooms2026: 533,
    beds2026: 1300,
    share2026ObjectsPct: 53.1,
    color: '#283D59',
  },
  {
    id: 'hostels',
    name: 'Xostellar',
    shortName: 'Xostellar',
    group: 'xostel',
    objects2024: 23,
    rooms2024: 163,
    beds2024: 500,
    objects2025: 25,
    rooms2025: 176,
    beds2025: 550,
    objects2026: 27,
    rooms2026: 191,
    beds2026: 606,
    share2026ObjectsPct: 9.4,
    color: '#967F63',
  },
  {
    id: 'sanatoriums',
    name: 'Sanatoriy va sog‘lomlashtirish obyektlari',
    shortName: 'Sanatoriy va sog‘lomlashtirish',
    group: 'sanatoriy',
    objects2024: null,
    rooms2024: null,
    beds2024: null,
    objects2025: null,
    rooms2025: null,
    beds2025: null,
    objects2026: null,
    rooms2026: null,
    beds2026: null,
    share2026ObjectsPct: null,
    color: '#D5C8B8',
  },
  {
    id: 'other',
    name: 'Boshqa joylashtirish vositalari',
    shortName: 'Boshqa vositalar',
    group: 'boshqa',
    objects2024: 28,
    rooms2024: 463,
    beds2024: 1113,
    objects2025: 30,
    rooms2025: 476,
    beds2025: 1178,
    objects2026: 27,
    rooms2026: 449,
    beds2026: 1121,
    share2026ObjectsPct: 9.4,
    color: '#846F57',
  },
];

export const ACCOMMODATION_TOTALS = {
  objects2024: 243,
  rooms2024: 3068,
  beds2024: 6629,
  objects2025: 269,
  rooms2025: 3500,
  beds2025: 7651,
  objects2026: 286,
  rooms2026: 3661,
  beds2026: 8015,
};

export const ACCOMMODATION_2026_STRUCTURAL_NOTES = [
  { label: 'Oilaviy mehmon uylari', share: '53,1%', count: '152 obyekt' },
  { label: 'Mehmonxonalar va shunga o‘xshash obyektlar', share: '28,0%', count: '80 obyekt' },
  { label: 'Xostellar', share: '9,4%', count: '27 obyekt' },
  { label: 'Boshqa joylashtirish vositalari', share: '9,4%', count: '27 obyekt' },
];

// 4. Mehmonxonalar sig‘imi va yulduzli toifalari (2024–2025)
export interface RoomCapacityBucket {
  bracket: string;
  count2024: number;
  count2025: number;
  delta: number;
}

export const HOTEL_CAPACITY_BUCKETS: RoomCapacityBucket[] = [
  { bracket: '1–10 xona', count2024: 14, count2025: 13, delta: -1 },
  { bracket: '11–20 xona', count2024: 20, count2025: 24, delta: 4 },
  { bracket: '21–30 xona', count2024: 8, count2025: 9, delta: 1 },
  { bracket: '31–50 xona', count2024: 12, count2025: 14, delta: 2 },
  { bracket: '51–100 xona', count2024: 9, count2025: 11, delta: 2 },
  { bracket: '101–400 xona', count2024: 3, count2025: 3, delta: 0 },
];

export interface StarCategoryItem {
  stars: number;
  label: string;
  count2024: number | null;
  count2025: number | null;
  note: string;
}

export const STAR_RATINGS_DATA: StarCategoryItem[] = [
  {
    stars: 1,
    label: '1 yulduz',
    count2024: null,
    count2025: null,
    note: '2024 va 2025 jadvalida ko‘rsatilmagan',
  },
  {
    stars: 2,
    label: '2 yulduz',
    count2024: null,
    count2025: 3,
    note: '2024-yil ustunida qiymat ko‘rsatilmagan (nol deb olinmaydi)',
  },
  {
    stars: 3,
    label: '3 yulduz',
    count2024: 3,
    count2025: 5,
    note: '2025-yilda +2 ta mehmonxonaga oshgan',
  },
  {
    stars: 4,
    label: '4 yulduz',
    count2024: null,
    count2025: 0,
    note: '2025 1-sentabrda 0 ta; 2026-yil 25-avgustda Mercure Khiva (4★) ochildi',
  },
  {
    stars: 5,
    label: '5 yulduz',
    count2024: 1,
    count2025: 1,
    note: 'Farovon Khiva — oliy toifali 5 yulduzli flagman',
  },
];

// 5A. 2026-yilda rasmiy davlat reyestrida yulduz toifasi ko‘rsatilgan mehmonxonalar (tourquality.uz)
export interface OfficialStarHotel {
  id: string;
  rank: number;
  name: string;
  city: 'Xiva' | 'Urganch';
  stars: 2 | 3 | 5;
  rooms: number;
  registrySource: string;
}

export const OFFICIAL_STAR_HOTELS_2026: OfficialStarHotel[] = [
  {
    id: 'star-farovon',
    rank: 1,
    name: 'FAROVON KHIVA',
    city: 'Xiva',
    stars: 5,
    rooms: 106,
    registrySource: 'tourquality.uz',
  },
  {
    id: 'star-khiva-residence',
    rank: 2,
    name: 'KHIVA RESIDENCE HOTEL',
    city: 'Xiva',
    stars: 3,
    rooms: 66,
    registrySource: 'tourquality.uz',
  },
  {
    id: 'star-bekchan',
    rank: 3,
    name: 'BEKCHAN HOTEL',
    city: 'Xiva',
    stars: 2,
    rooms: 22,
    registrySource: 'tourquality.uz',
  },
  {
    id: 'star-annex',
    rank: 4,
    name: 'ANNEX',
    city: 'Xiva',
    stars: 2,
    rooms: 11,
    registrySource: 'tourquality.uz',
  },
  {
    id: 'star-xonobod',
    rank: 5,
    name: 'XONOBOD',
    city: 'Xiva',
    stars: 2,
    rooms: 10,
    registrySource: 'tourquality.uz',
  },
  {
    id: 'star-horizon-haven',
    rank: 6,
    name: 'HORIZON HAVEN',
    city: 'Urganch',
    stars: 2,
    rooms: 45,
    registrySource: 'tourquality.uz',
  },
];

// 5B. Xalqaro franchayzing va mehmonxona brendlari: MERCURE KHIVA — ACCOR
export const MERCURE_KHIVA_PROFILE = {
  name: 'Mercure Khiva',
  parentCompany: 'Accor',
  brand: 'Mercure',
  stars: 4,
  rating: '4,7',
  address: 'Khorrotlar ko‘chasi, 81, Xiva',
  announcedDate: '2026-yil 25-avgust',
  headlineNote:
    '2026-yil 25-avgustda O‘zbekiston Turizm qo‘mitasi Xorazm viloyatida birinchi xalqaro mehmonxona brendi — Mercure ochilganini e’lon qildi.',
  sources: 'O‘zbekiston Turizm qo‘mitasi, O‘zbekiston Respublikasi Hukumat portali va Accor rasmiy sayti',
  keyStats: [
    { label: 'Xonalar soni', value: '145 ta' },
    { label: 'Bir vaqtda qabul sig‘imi', value: '300 nafar' },
    { label: 'Investitsiya hajmi', value: '26 mln $' },
    { label: 'Yangi ish o‘rinlari', value: '200 ta' },
    { label: 'Konferensiya xonalari', value: '3 ta' },
    { label: 'Restoranlar', value: '2 ta' },
  ],
  amenities: ['Basseyn', 'SPA va hammam', 'Sauna', '3 ta konferensiya zali (MICE)', '2 ta restoran'],
  strategicImpacts: [
    'Xalqaro turistlarni tizimli jalb qilish va hududga ishonchni oshirish',
    'Global bronlash va sodiqlik tizimlariga to‘g‘ridan-to‘g‘ri integratsiya',
    'Xorazm mehmondo‘stlik bozorida xalqaro xizmat ko‘rsatish standartlarini joriy etish',
    'Xalqaro biznes uchrashuvlari va MICE turizmi oqimini qabul qilish salohiyati',
    'Hududning xalqaro mehmonxona va investitsiya bozoridagi tanilishini kuchaytirish',
  ],
};

// 5C. Halal taomlari mavjudligi qayd etilgan mehmonxonalar
export interface HalalHotelItem {
  id: string;
  rank: number;
  name: string;
  city: 'Xiva' | 'Urganch';
  halalNote: string;
  tagLabel: string;
}

export const HALAL_HOTELS_DATA: HalalHotelItem[] = [
  {
    id: 'halal-farovon',
    rank: 1,
    name: 'Farovon Khiva',
    city: 'Xiva',
    halalNote: 'Restoranda halal taomlar ko‘rsatilgan',
    tagLabel: 'Restoranda halal taomlar',
  },
  {
    id: 'halal-shaherezada',
    rank: 2,
    name: 'Shaherezada Boutique Hotel',
    city: 'Xiva',
    halalNote: 'Restoranda halal ovqat variantlari',
    tagLabel: 'Halal ovqat variantlari',
  },
  {
    id: 'halal-orient-star',
    rank: 3,
    name: 'Orient Star Khiva',
    city: 'Xiva',
    halalNote: 'Restoranida halal ovqat variantlari',
    tagLabel: 'Halal ovqat variantlari',
  },
  {
    id: 'halal-farohat-ona',
    rank: 4,
    name: 'Farohat Ona',
    city: 'Xiva',
    halalNote: 'Halal ovqatlanish varianti ko‘rsatilgan',
    tagLabel: 'Halal ovqatlanish',
  },
  {
    id: 'halal-turkezm',
    rank: 5,
    name: 'Turkezm Hotel',
    city: 'Urganch',
    halalNote: 'Halal/no-alcohol-friendly sifatida tavsiflangan',
    tagLabel: 'Halal / alkogolsiz muhit',
  },
];

// 5D. Turistlarga xizmat ko‘rsatuvchi subyektlar
export const SERVICE_PROVIDERS_DATA = [
  {
    id: 'tour-operators',
    name: 'Tur operatorlar',
    count2024: 92,
    count2025: 103,
    delta: 11,
    growthPct: 12.0,
    description: 'Xalqaro va mahalliy marshrutlarni shakllantiruvchi litsenziyalangan turoperatorlar.',
  },
  {
    id: 'tour-agencies',
    name: 'Tur agentliklar',
    count2024: 13,
    count2025: 14,
    delta: 1,
    growthPct: 7.7,
    description: 'Sayohat paketlarini sotish va sayyohlarga maslahat xizmatlarini ko‘rsatuvchi agentliklar.',
  },
  {
    id: 'guides',
    name: 'Gid-ekskursovodlar',
    count2024: 264,
    count2025: 281,
    delta: 17,
    growthPct: 6.4,
    description: 'Tarixiy obidalar va muzeylarda malakali hamrohlik xizmatini ko‘rsatuvchi gidlar.',
  },
];

// 6. 2026-yil uchun turizm maqsadli ko‘rsatkichlari (PQ-394, 2024-yil 15-noyabr, LEX.UZ)
export interface Target2026Item {
  id: string;
  label: string;
  valueDisplay: string;
  category: 'Oqim va eksport' | 'Infratuzilma o‘rinlari' | 'Bozor kengayishi';
  detail: string;
}

export const TARGETS_2026_PQ394: Target2026Item[] = [
  {
    id: 't-foreign',
    label: 'Xorijiy turistlar',
    valueDisplay: '1 800 000 nafar',
    category: 'Oqim va eksport',
    detail: '2025-yil 8 oylik amaldagi natija (1 498,2 ming) yillik marra sari yuqori sur’atni ko‘rsatmoqda.',
  },
  {
    id: 't-domestic',
    label: 'Ichki turistlar',
    valueDisplay: '5 000 000 nafar',
    category: 'Oqim va eksport',
    detail: 'Hududiy ziyorat, madaniy va oilaviy sayohatlarni kengaytirish bo‘yicha maqsadli reja.',
  },
  {
    id: 't-export',
    label: 'Turizm xizmatlari eksporti',
    valueDisplay: '700 mln $',
    category: 'Oqim va eksport',
    detail: 'AQSH dollarida belgilangan 2026-yilgi xizmatlar eksporti ko‘rsatkichi.',
  },
  {
    id: 't-new-facilities',
    label: 'Yangi joylashtirish vositalari',
    valueDisplay: '+65 ta',
    category: 'Bozor kengayishi',
    detail: '2026-yil davomida yangidan ishga tushirilishi rejalashtirilgan obyektlar soni.',
  },
  {
    id: 't-hotel-beds',
    label: 'Mehmonxonalarda qo‘shimcha o‘rinlar',
    valueDisplay: '+900 ta',
    category: 'Infratuzilma o‘rinlari',
    detail: 'Yangi mehmonxona loyihalari hisobiga yaratiladigan qo‘shimcha o‘rinlar fondi.',
  },
  {
    id: 't-guesthouse-beds',
    label: 'Oilaviy mehmon uylarida qo‘shimcha o‘rinlar',
    valueDisplay: '+280 ta',
    category: 'Infratuzilma o‘rinlari',
    detail: 'Mahalliy oilaviy tadbirkorlik segmentida kengaytiriladigan o‘rinlar.',
  },
  {
    id: 't-hostel-beds',
    label: 'Xostellarda qo‘shimcha o‘rinlar',
    valueDisplay: '+80 ta',
    category: 'Infratuzilma o‘rinlari',
    detail: 'Yoshlar va mustaqil sayohatchilar uchun budjet joylashtirish quvvati.',
  },
  {
    id: 't-operators',
    label: 'Yangi tur operator va tur agentlar',
    valueDisplay: '+35 ta',
    category: 'Bozor kengayishi',
    detail: 'Xizmat ko‘rsatuvchi subyektlar tarmog‘ini kengaytirish maqsadi.',
  },
];

// 7. Galereya (6 ta maxsus yaratilgan realistik Xorazm fotosuratlari)
export interface GalleryItem {
  id: string;
  title: string;
  category: 'Me’moriy obidalar' | 'Tarixiy majmualar' | 'Madaniy meros';
  period: string;
  location: string;
  image: string;
  aspect: 'wide' | 'tall' | 'standard';
  description: string;
  architecturalNote: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-ichan-qala',
    title: 'Ichan-Qal’a qal’a majmuasi',
    category: 'Tarixiy majmualar',
    period: 'XIV–XIX asrlar',
    location: 'Xiva shahri',
    image: IMAGES.ichanQala,
    aspect: 'wide',
    description:
      'Markaziy Osiyoda butunligicha saqlanib qolgan yagona qal’a-shahar va YuNESKOning Butunjahon merosi ro‘yxatiga kiritilgan ilk obyekt.',
    architecturalNote: 'Paxsavor qal’a devorlari uzunligi 2 200 m, 50 dan ortiq tarixiy inshoot.',
  },
  {
    id: 'gal-kalta-minor',
    title: 'Kalta Minor minorasi',
    category: 'Me’moriy obidalar',
    period: '1851–1855-yillar',
    location: 'Ichan-Qal’a g‘arbiy qismi',
    image: IMAGES.kaltaMinor,
    aspect: 'tall',
    description:
      'To‘liq sirlangan firuza, moviy va oq koshinlar bilan qoplangan Xivaning eng mashhur me’moriy timsoli.',
    architecturalNote: 'Asos diametri 14,2 m, balandligi 29 m; to‘liq sirlangan noyob qoplama.',
  },
  {
    id: 'gal-tosh-hovli',
    title: 'Tosh-Hovli xon saroyi',
    category: 'Tarixiy majmualar',
    period: '1830–1838-yillar',
    location: 'Ichan-Qal’a sharqiy qismi',
    image: IMAGES.toshHovli,
    aspect: 'standard',
    description:
      'Olloqulixon davrida bunyod etilgan, o‘ymakor yog‘och ayvonlari va Xorazm moviy koshin san’ati bilan mashhur saroy majmuasi.',
    architecturalNote: '150 dan ortiq xona va uchta asosiy ichki hovli kompozitsiyasi.',
  },
  {
    id: 'gal-islam-khoja',
    title: 'Islomxo‘ja minorasi va madrasasi',
    category: 'Me’moriy obidalar',
    period: '1908–1910-yillar',
    location: 'Ichan-Qal’a janubi-sharqi',
    image: IMAGES.islamKhoja,
    aspect: 'tall',
    description:
      'Terrakota pishgan g‘isht va gorizontal firuza koshin belbog‘lari bilan Xiva osmonini bezab turuvchi eng baland minora.',
    architecturalNote: 'Balandligi 56,6 m — Xivaning eng yuksak kuzatuv va me’moriy nuqtasi.',
  },
  {
    id: 'gal-juma-mosque',
    title: 'Xiva Juma masjidi',
    category: 'Madaniy meros',
    period: 'X–XVIII asrlar',
    location: 'Ichan-Qal’a markazi',
    image: IMAGES.jumaMosque,
    aspect: 'standard',
    description:
      'Tomdagi yorug‘lik tuynuklari va yuzlab qo‘lda o‘yilgan qadimiy yog‘och ustunlari bilan betakror ichki fazoga ega obida.',
    architecturalNote: '213 ta o‘ymakor yog‘och ustun, eng qadimiylari X–XI asrlarga oid.',
  },
  {
    id: 'gal-ayaz-kala',
    title: 'Qadimgi Xorazm vohasi qal’alari',
    category: 'Madaniy meros',
    period: 'Mil. avv. IV — mil. VII asr',
    location: 'Qadimgi Xorazm hududi',
    image: IMAGES.ayazKala,
    aspect: 'wide',
    description:
      'Qizilqum etaklarida qad rostlagan qadimgi Xorazm mudofaa qal’alari — sahro va tarixiy ziyorat marshrutlarining asosiy nuqtasi.',
    architecturalNote: 'Ko‘p qatlamli xom g‘isht istehkomlari va panoramik sahro relyefi.',
  },
];

// 8. Xulosalar va rasmiy manbalar
export const ANALYTICAL_THESES = [
  {
    number: '01',
    title: 'Xorijiy oqim ikki yil ketma-ket rekord sur’atda kengaymoqda',
    body: '2024-yilda xorijiy turistlar soni 2023-yilga nisbatan 201,3% ga yetib (564,7 mingdan 1 136,9 mingga), ikki barobardan ziyod oshdi. 2025-yilning atigi 8 oyida (1 498,2 ming) 2024-yilning to‘liq yillik ko‘rsatkichidan ham 361,3 ming nafarga o‘zib ketildi.',
  },
  {
    number: '02',
    title: '2026-yil 1-yanvar holatiga joylashtirish fondi 8 015 o‘ringa yetdi',
    body: 'Obyektlar soni 2024-yildagi 243 tadan 2025-yil 1-sentabrda 269 taga, 2026-yil 1-yanvarda esa 286 taga (+43) ko‘paydi; oilaviy mehmon uylari 152 ta obyekt bilan jami fondning 53,1% ulushini tashkil etadi.',
  },
  {
    number: '03',
    title: 'Xorazmda ilk xalqaro mehmonxona brendi — Mercure Khiva (Accor) ochildi',
    body: '2026-yil 25-avgustda e’lon qilingan 4 yulduzli Mercure Khiva (145 xona, 300 o‘rin, 26 mln $ investitsiya, 200 yangi ish o‘rni, 3 ta konferensiya xonasi) viloyatni global bronlash va MICE bozoriga integratsiya qiladi.',
  },
  {
    number: '04',
    title: 'Sertifikatlangan yulduzli reyestr va halal xizmatlar diversifikatsiyasi',
    body: 'Davlat reyestrida (tourquality.uz) 6 ta yulduzli mehmonxona (jumladan 5★ Farovon Khiva — 106 xona va 3★ Khiva Residence — 66 xona) qayd etilgan; Xiva va Urganchdagi 5 ta mehmonxonada halal ovqatlanish imkoniyatlari mavjud.',
  },
  {
    number: '05',
    title: 'PQ-394-son qaror bilan 2026-yil uchun yirik strategik marralar belgilangan',
    body: '2026-yil rejasi sifatida 1,8 mln xorijiy va 5,0 mln ichki turist, 700 mln AQSH dollari eksporti, +65 yangi joylashtirish vositasi hamda mehmonxona, oilaviy uy va xostellarda jami +1 260 qo‘shimcha o‘rin belgilangan.',
  },
];

export const OFFICIAL_SOURCES = [
  {
    title: 'O‘zbekiston Respublikasi Prezidentining PQ-394-son qarori (2024-yil 15-noyabr)',
    detail: 'Xorazm viloyatining 2026-yil uchun maqsadli turizm ko‘rsatkichlari (reja, amaldagi natija emas). Manba: LEX.UZ.',
    period: '2026-yil maqsadli rejasi',
  },
  {
    title: '«Yashil iqtisodiyot va taraqqiyot» ilmiy jurnali, 2026-yil oktabr, 10-son, IV-qism',
    detail: '2026-yil 1-yanvar holatiga Xorazm joylashtirish vositalarining umumiy tarkibi (286 obyekt, 3 661 xona, 8 015 o‘rin). Manba: yashil-iqtisodiyot-taraqqiyot.uz.',
    period: '2026-yil 1-yanvar holati',
  },
  {
    title: 'Turizm xizmatlarini sertifikatlash markazi davlat reyestri (tourquality.uz)',
    detail: '2026-yilda yulduz toifasi tasdiqlangan 6 ta mehmonxona (Farovon Khiva, Khiva Residence, Bekchan, Annex, Xonobod, Horizon Haven).',
    period: '2026-yil davlat reyestri',
  },
  {
    title: 'O‘zbekiston Turizm qo‘mitasi, Hukumat portali va Accor rasmiy ma’lumotlari',
    detail: '2026-yil 25-avgustda e’lon qilingan Mercure Khiva (Accor, 4★, 145 xona, 26 mln $ investitsiya) ochilishi va ko‘rsatkichlari.',
    period: '2026-yil 25-avgust',
  },
  {
    title: 'Xorazm viloyati 2024–2025-yillar tahliliy PDF hisobotlari va bronlash platformalari',
    detail: 'Xorijiy/ichki oqim (8-bet), 2024–2025 infratuzilma, sig‘im va xizmat subyektlari hamda 5 ta mehmonxonada halal ovqatlanish qaydlari.',
    period: '2023–2025-yillar',
  },
];

export function formatUzNumber(value: number, decimals = 0): string {
  const fixed = value.toFixed(decimals);
  const [intPart, decPart] = fixed.split('.');
  const formattedInt = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  return decPart !== undefined ? `${formattedInt},${decPart}` : formattedInt;
}

export function formatSignedDelta(delta: number | null): string {
  if (delta === null) return '—';
  if (delta > 0) return `+${formatUzNumber(delta)}`;
  if (delta < 0) return `−${formatUzNumber(Math.abs(delta))}`;
  return '0';
}
