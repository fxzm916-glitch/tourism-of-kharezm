import { useMemo, useState } from 'react';
import { ArrowUpDown, Building2, MapPin, Search, Star } from 'lucide-react';
import {
  HALAL_HOTELS_DATA,
  IMAGES,
  MERCURE_KHIVA_PROFILE,
  OFFICIAL_STAR_HOTELS_2026,
  SERVICE_PROVIDERS_DATA,
  formatUzNumber,
} from '../data/khorezmData';
import { SectionBackdrop } from './SectionBackdrop';

type CatalogTab = 'brands' | 'starRegistry' | 'halal' | 'providers';
type CityFilter = 'Barchasi' | 'Xiva' | 'Urganch';
type StarFilter = 'all' | 5 | 3 | 2;
type StarSort = 'starsDesc' | 'roomsDesc' | 'nameAsc';

export function RegistrySection() {
  const [activeTab, setActiveTab] = useState<CatalogTab>('brands');
  const [searchQuery, setSearchQuery] = useState('');
  const [cityFilter, setCityFilter] = useState<CityFilter>('Barchasi');
  const [starFilter, setStarFilter] = useState<StarFilter>('all');
  const [starSort, setStarSort] = useState<StarSort>('starsDesc');

  const filteredStarHotels = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = OFFICIAL_STAR_HOTELS_2026.filter((h) => {
      const matchCity = cityFilter === 'Barchasi' || h.city === cityFilter;
      const matchStar = starFilter === 'all' || h.stars === starFilter;
      const matchQuery = !q || h.name.toLowerCase().includes(q) || h.city.toLowerCase().includes(q);
      return matchCity && matchStar && matchQuery;
    });

    return [...list].sort((a, b) => {
      if (starSort === 'roomsDesc') return b.rooms - a.rooms;
      if (starSort === 'nameAsc') return a.name.localeCompare(b.name, 'uz');
      return b.stars - a.stars || b.rooms - a.rooms;
    });
  }, [searchQuery, cityFilter, starFilter, starSort]);

  const filteredHalalHotels = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return HALAL_HOTELS_DATA.filter((h) => {
      const matchCity = cityFilter === 'Barchasi' || h.city === cityFilter;
      const matchQuery =
        !q ||
        h.name.toLowerCase().includes(q) ||
        h.city.toLowerCase().includes(q) ||
        h.halalNote.toLowerCase().includes(q);
      return matchCity && matchQuery;
    });
  }, [searchQuery, cityFilter]);

  const totalCertifiedRooms = OFFICIAL_STAR_HOTELS_2026.reduce((sum, h) => sum + h.rooms, 0);

  return (
    <section id="reyestrlar" className="relative overflow-hidden bg-[#FFFFFF] py-20 lg:py-28">
      <SectionBackdrop
        imageSrc={IMAGES.ichanQala}
        alt="Ichan-Qal’a me’moriy silueti"
        tone="white"
      />

      <div className="relative z-10 mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        {/* Heading + 4 Registry Switcher Tabs */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#58493E]/16 pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-tabular text-xs font-medium tracking-wide text-[#846F57]">
              05 · Kataloglar, davlat reyestrlari va xalqaro brendlar
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#58493E] sm:text-4xl">
              Xalqaro franchayzing, yulduzli reyestr, halal xizmatlar va subyektlar
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Katalog turlari"
            className="flex flex-wrap items-center gap-1 rounded-md border border-[#58493E]/16 bg-[#F2ECE4] p-1"
          >
            {(
              [
                { id: 'brands', label: 'Xalqaro brend (Mercure)' },
                { id: 'starRegistry', label: 'Yulduzli reyestr (6)' },
                { id: 'halal', label: 'Halal xizmatlar (5)' },
                { id: 'providers', label: 'Xizmat subyektlari (398)' },
              ] as { id: CatalogTab; label: string }[]
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={activeTab === tab.id}
                onClick={() => {
                  setActiveTab(tab.id);
                  setSearchQuery('');
                  setCityFilter('Barchasi');
                }}
                className={`rounded px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  activeTab === tab.id
                    ? 'bg-[#283D59] text-[#FFFFFF]'
                    : 'text-[#846F57] hover:text-[#58493E]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* VIEW 1: XALQARO FRANCHAYZING — MERCURE KHIVA (ACCOR) */}
        {activeTab === 'brands' && (
          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Flagship Architectural Feature Panel */}
            <div className="rounded-lg border border-[#58493E] bg-[#58493E] p-7 text-[#FFFFFF] sm:p-9 lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#D5C8B8]/20 pb-5">
                <div className="text-xs text-[#D5C8B8]">
                  Xalqaro franchayzing · {MERCURE_KHIVA_PROFILE.parentCompany} guruhi ·{' '}
                  {MERCURE_KHIVA_PROFILE.announcedDate}
                </div>
                <div className="font-tabular text-xs font-semibold text-[#FFFFFF]">
                  4 yulduz · Reyting {MERCURE_KHIVA_PROFILE.rating}
                </div>
              </div>

              <div className="mt-6">
                <h3 className="font-display text-3xl font-semibold tracking-tight text-[#FFFFFF] sm:text-4xl">
                  {MERCURE_KHIVA_PROFILE.name} — {MERCURE_KHIVA_PROFILE.parentCompany}
                </h3>
                <p className="mt-2 flex items-center gap-2 text-sm text-[#D5C8B8]">
                  <MapPin className="h-4 w-4 shrink-0 text-[#D5C8B8]" aria-hidden="true" />
                  <span>{MERCURE_KHIVA_PROFILE.address}</span>
                </p>
                <p className="mt-4 text-sm leading-relaxed text-[#F2ECE4]">
                  {MERCURE_KHIVA_PROFILE.headlineNote}
                </p>
              </div>

              {/* 6 Tabular Flagship Metrics */}
              <div className="mt-8 grid grid-cols-2 gap-4 border-y border-[#D5C8B8]/20 py-6 sm:grid-cols-3">
                {MERCURE_KHIVA_PROFILE.keyStats.map((st) => (
                  <div key={st.label}>
                    <div className="font-tabular text-2xl font-semibold text-[#FFFFFF]">
                      {st.value}
                    </div>
                    <div className="mt-1 text-xs text-[#D5C8B8]">{st.label}</div>
                  </div>
                ))}
              </div>

              {/* Infrastructure Amenities */}
              <div className="mt-6">
                <div className="text-xs font-medium text-[#D5C8B8]">
                  Mavjud xizmat va infratuzilma tarkibi
                </div>
                <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-sm text-[#FFFFFF]">
                  {MERCURE_KHIVA_PROFILE.amenities.map((item, idx) => (
                    <span key={item} className="inline-flex items-center gap-3">
                      <span>{item}</span>
                      {idx < MERCURE_KHIVA_PROFILE.amenities.length - 1 && (
                        <span className="text-[#D5C8B8]/60" aria-hidden="true">
                          ·
                        </span>
                      )}
                    </span>
                  ))}
                </div>
              </div>

              <p className="mt-6 text-xs text-[#D5C8B8]/85">
                Manbalar: {MERCURE_KHIVA_PROFILE.sources}.
              </p>
            </div>

            {/* Strategic Importance Column */}
            <div className="flex flex-col justify-between gap-6 lg:col-span-5">
              <div className="rounded-lg border border-[#58493E]/15 bg-[#F2ECE4] p-7">
                <div className="flex items-center gap-2 text-xs font-medium text-[#283D59]">
                  <Building2 className="h-4 w-4" aria-hidden="true" />
                  <span>Strategik ahamiyati</span>
                </div>
                <h4 className="mt-2 font-display text-2xl font-semibold text-[#58493E]">
                  Nima uchun Mercure Khiva hudud uchun muhim?
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-[#846F57]">
                  Xorazmda xalqaro mehmonxona brendi ostida faoliyat yuritayotgan birinchi yirik
                  obyekt sifatida quyidagi besh yo‘nalishda turtki beradi:
                </p>

                <ol className="mt-5 divide-y divide-[#58493E]/12 border-t border-[#58493E]/12">
                  {MERCURE_KHIVA_PROFILE.strategicImpacts.map((point, idx) => (
                    <li
                      key={point}
                      className="flex items-baseline gap-3.5 py-3 text-sm text-[#58493E]"
                    >
                      <span className="font-tabular text-xs font-semibold text-[#283D59]">
                        0{idx + 1}
                      </span>
                      <span className="leading-snug">{point}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="rounded-lg border border-[#58493E]/15 bg-[#D5C8B8]/45 p-5 text-xs leading-relaxed text-[#58493E]">
                <strong className="font-semibold text-[#283D59]">Qiyosiy eslatma:</strong> 2025-yil
                1-sentabr jadvalida Xorazmda 4 yulduzli mehmonxonalar soni 0 ta sifatida qayd
                etilgan edi. 2026-yil 25-avgustda 145 xonali Mercure Khiva (4★) ishga tushishi ushbu
                segmentdagi bo‘shliqni yirik xalqaro standart bilan to‘ldirdi.
              </div>
            </div>
          </div>
        )}

        {/* VIEW 2: 2026 YULDUZLI MEHMONXONALAR DAVLAT REYESTRI (tourquality.uz) */}
        {activeTab === 'starRegistry' && (
          <div className="mt-10">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              <div className="rounded-lg border border-[#58493E]/15 bg-[#F2ECE4] p-6 lg:col-span-4">
                <div className="font-tabular text-xs text-[#283D59]">
                  Davlat reyestri · tourquality.uz
                </div>
                <h3 className="mt-2 font-display text-2xl font-semibold text-[#58493E]">
                  Sertifikatlangan yulduzli mehmonxonalar (2026)
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#846F57]">
                  O‘zbekiston Turizm xizmatlarini sertifikatlash markazi reyestrida obyekt nomi,
                  joylashuvi, xonalar soni, davlat reyestri raqami, sertifikat muddati va yulduz
                  toifasi rasman qayd etiladi.
                </p>

                <div className="mt-6 grid grid-cols-2 gap-4 border-t border-[#58493E]/15 pt-5">
                  <div>
                    <div className="font-tabular text-3xl font-semibold text-[#58493E]">
                      {OFFICIAL_STAR_HOTELS_2026.length}
                    </div>
                    <div className="text-xs text-[#846F57]">Reyestrdagi obyektlar</div>
                  </div>
                  <div>
                    <div className="font-tabular text-3xl font-semibold text-[#283D59]">
                      {totalCertifiedRooms}
                    </div>
                    <div className="text-xs text-[#846F57]">Jami yulduzli xonalar</div>
                  </div>
                </div>
              </div>

              <div className="rounded-lg border border-[#58493E]/15 bg-[#FFFFFF] lg:col-span-8">
                {/* Search + City + Star + Sort Controls */}
                <div className="flex flex-col gap-3 border-b border-[#58493E]/12 p-5 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
                  <div className="relative flex-1 min-w-[200px]">
                    <Search
                      className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#846F57]"
                      aria-hidden="true"
                    />
                    <input
                      type="search"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Mehmonxona yoki shahar..."
                      aria-label="Yulduzli mehmonxonalarni qidirish"
                      className="w-full rounded-md border border-[#58493E]/18 bg-[#F2ECE4] py-2 pl-9 pr-3 text-xs text-[#58493E] placeholder:text-[#846F57] focus:border-[#283D59] focus:bg-[#FFFFFF] focus:outline-none"
                    />
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <div className="inline-flex rounded border border-[#58493E]/15 bg-[#F2ECE4] p-0.5">
                      {(['Barchasi', 'Xiva', 'Urganch'] as CityFilter[]).map((c) => (
                        <button
                          key={c}
                          type="button"
                          onClick={() => setCityFilter(c)}
                          className={`rounded px-2.5 py-1 text-xs font-medium cursor-pointer ${
                            cityFilter === c
                              ? 'bg-[#283D59] text-[#FFFFFF]'
                              : 'text-[#846F57] hover:text-[#58493E]'
                          }`}
                        >
                          {c}
                        </button>
                      ))}
                    </div>

                    <div className="inline-flex rounded border border-[#58493E]/15 bg-[#F2ECE4] p-0.5">
                      {(
                        [
                          { id: 'all', label: 'Barcha ★' },
                          { id: 5, label: '5★' },
                          { id: 3, label: '3★' },
                          { id: 2, label: '2★' },
                        ] as { id: StarFilter; label: string }[]
                      ).map((sf) => (
                        <button
                          key={String(sf.id)}
                          type="button"
                          onClick={() => setStarFilter(sf.id)}
                          className={`rounded px-2.5 py-1 font-tabular text-xs font-medium cursor-pointer ${
                            starFilter === sf.id
                              ? 'bg-[#58493E] text-[#FFFFFF]'
                              : 'text-[#846F57] hover:text-[#58493E]'
                          }`}
                        >
                          {sf.label}
                        </button>
                      ))}
                    </div>

                    <div className="inline-flex items-center gap-1 rounded border border-[#58493E]/16 bg-[#FFFFFF] px-2.5 py-1.5 text-xs text-[#846F57]">
                      <ArrowUpDown className="h-3.5 w-3.5" aria-hidden="true" />
                      <select
                        aria-label="Mehmonxonalarni saralash"
                        value={starSort}
                        onChange={(e) => setStarSort(e.target.value as StarSort)}
                        className="bg-transparent font-medium text-[#58493E] focus:outline-none cursor-pointer"
                      >
                        <option value="starsDesc">Yulduz bo‘yicha</option>
                        <option value="roomsDesc">Xonalar bo‘yicha</option>
                        <option value="nameAsc">Nomi bo‘yicha</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Official Star Table */}
                {filteredStarHotels.length === 0 ? (
                  <div className="p-10 text-center text-sm text-[#846F57]">
                    Tanlangan filtr bo‘yicha yulduzli mehmonxona topilmadi.
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[500px] border-collapse text-left text-sm">
                      <thead>
                        <tr className="border-b border-[#58493E]/12 bg-[#F2ECE4] text-xs font-medium text-[#846F57]">
                          <th className="py-3 pl-5 pr-3">№</th>
                          <th className="py-3 px-3">Mehmonxona nomi</th>
                          <th className="py-3 px-3">Joylashuvi</th>
                          <th className="py-3 px-3">Yulduz darajasi</th>
                          <th className="py-3 pl-3 pr-5 text-right">Xonalar soni</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#58493E]/10">
                        {filteredStarHotels.map((hotel) => (
                          <tr key={hotel.id} className="transition-colors hover:bg-[#F2ECE4]">
                            <td className="py-4 pl-5 pr-3 font-tabular text-xs text-[#846F57]">
                              0{hotel.rank}
                            </td>
                            <td className="py-4 px-3 font-semibold text-[#58493E]">{hotel.name}</td>
                            <td className="py-4 px-3 text-[#846F57]">{hotel.city}</td>
                            <td className="py-4 px-3">
                              <span className="inline-flex items-center gap-1 font-tabular text-xs font-semibold text-[#967F63]">
                                {Array.from({ length: hotel.stars }).map((_, i) => (
                                  <Star
                                    key={i}
                                    className="h-3.5 w-3.5 fill-[#967F63] text-[#967F63]"
                                    aria-hidden="true"
                                  />
                                ))}
                                <span className="ml-1.5 text-[#58493E]">{hotel.stars} yulduz</span>
                              </span>
                            </td>
                            <td className="py-4 pl-3 pr-5 text-right font-tabular font-semibold text-[#283D59]">
                              {hotel.rooms} xona
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* VIEW 3: HALAL TAOMLARI QAYD ETILGAN MEHMONXONALAR */}
        {activeTab === 'halal' && (
          <div className="mt-10">
            <div className="flex flex-col gap-4 pb-6 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h3 className="font-display text-2xl font-semibold text-[#58493E]">
                  Halal ovqatlanish variantlari qayd etilgan mehmonxonalar
                </h3>
                <p className="mt-1 text-sm text-[#846F57]">
                  Bronlash platformalarida halal taomlar va oilaviy-halol muhit bilan ko‘rsatilgan
                  Xiva va Urganch mehmonxonalari.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <div className="relative">
                  <Search
                    className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#846F57]"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Mehmonxona qidirish..."
                    aria-label="Halal mehmonxonalarni qidirish"
                    className="rounded-md border border-[#58493E]/18 bg-[#F2ECE4] py-2 pl-9 pr-3 text-xs text-[#58493E] placeholder:text-[#846F57] focus:border-[#283D59] focus:bg-[#FFFFFF] focus:outline-none"
                  />
                </div>
                <div className="inline-flex rounded border border-[#58493E]/15 bg-[#F2ECE4] p-0.5">
                  {(['Barchasi', 'Xiva', 'Urganch'] as CityFilter[]).map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setCityFilter(c)}
                      className={`rounded px-3 py-1.5 text-xs font-medium cursor-pointer ${
                        cityFilter === c
                          ? 'bg-[#283D59] text-[#FFFFFF]'
                          : 'text-[#846F57] hover:text-[#58493E]'
                      }`}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {filteredHalalHotels.length === 0 ? (
              <div className="rounded-lg border border-[#58493E]/14 bg-[#F2ECE4] p-10 text-center text-sm text-[#846F57]">
                Qidiruv bo‘yicha natija topilmadi.
              </div>
            ) : (
              <div className="divide-y divide-[#58493E]/12 rounded-lg border border-[#58493E]/15 bg-[#F2ECE4]">
                {filteredHalalHotels.map((item) => (
                  <div
                    key={item.id}
                    className="grid grid-cols-1 items-center gap-3 px-6 py-5 transition-colors hover:bg-[#FFFFFF] md:grid-cols-12"
                  >
                    <div className="font-tabular text-sm font-semibold text-[#283D59] md:col-span-1">
                      0{item.rank}
                    </div>
                    <div className="md:col-span-4">
                      <div className="font-display text-xl font-semibold text-[#58493E]">
                        {item.name}
                      </div>
                      <div className="mt-0.5 text-xs text-[#846F57]">{item.city} shahri</div>
                    </div>
                    <div className="text-sm text-[#58493E] md:col-span-5">{item.halalNote}</div>
                    <div className="font-tabular text-xs font-medium text-[#283D59] md:col-span-2 md:text-right">
                      {item.tagLabel}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* VIEW 4: TURISTLARGA XIZMAT KO‘RSATUVCHI SUBYEKTLAR (398 TA) */}
        {activeTab === 'providers' && (
          <div className="mt-10">
            <div className="mb-6 flex flex-wrap items-baseline justify-between gap-4">
              <div>
                <h3 className="font-display text-2xl font-semibold text-[#58493E]">
                  Turistlarga xizmat ko‘rsatuvchi subyektlar (2024 vs 2025 1-sentabr)
                </h3>
                <p className="mt-1 text-sm text-[#846F57]">
                  2026-yil PQ-394 rejasida qo‘shimcha +35 ta yangi tur operator va tur agentlik
                  ochilishi ko‘zda tutilgan.
                </p>
              </div>
              <div className="font-tabular text-sm text-[#846F57]">
                2024: <strong className="text-[#58493E]">369</strong> · 2025 1-sentabr:{' '}
                <strong className="text-[#58493E]">398</strong> · O‘sish:{' '}
                <strong className="text-[#283D59]">+29 subyekt</strong>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {SERVICE_PROVIDERS_DATA.map((sp, index) => {
                const surfaces = [
                  'bg-[#58493E] text-[#FFFFFF] border-[#58493E]',
                  'bg-[#D5C8B8]/55 text-[#58493E] border-[#58493E]/15',
                  'bg-[#846F57] text-[#FFFFFF] border-[#846F57]',
                ];
                const isDark = index === 0 || index === 2;
                const sharePct = ((sp.count2025 / 398) * 100).toFixed(1).replace('.', ',');
                return (
                  <div
                    key={sp.id}
                    className={`flex flex-col justify-between rounded-lg border p-6 sm:p-7 ${surfaces[index]}`}
                  >
                    <div>
                      <div
                        className={`flex items-center justify-between text-xs ${
                          isDark ? 'text-[#D5C8B8]' : 'text-[#846F57]'
                        }`}
                      >
                        <span>{sp.name}</span>
                        <span className="font-tabular">{sharePct}% ulush</span>
                      </div>
                      <div className="mt-4 flex items-baseline gap-3">
                        <span className="font-tabular text-4xl font-semibold">
                          {formatUzNumber(sp.count2025)}
                        </span>
                        <span
                          className={`font-tabular text-sm font-medium ${
                            isDark ? 'text-[#D5C8B8]' : 'text-[#283D59]'
                          }`}
                        >
                          +{sp.delta} ({sp.growthPct.toFixed(1).replace('.', ',')}%)
                        </span>
                      </div>
                      <p
                        className={`mt-3 text-sm leading-relaxed ${
                          isDark ? 'text-[#F2ECE4]' : 'text-[#58493E]/85'
                        }`}
                      >
                        {sp.description}
                      </p>
                    </div>

                    <div className="mt-6">
                      <div
                        className={`h-1.5 w-full overflow-hidden rounded-full ${
                          isDark ? 'bg-[#FFFFFF]/20' : 'bg-[#58493E]/15'
                        }`}
                      >
                        <div
                          className={`h-full rounded-full ${
                            isDark ? 'bg-[#D5C8B8]' : 'bg-[#283D59]'
                          }`}
                          style={{ width: `${(sp.count2025 / 398) * 100}%` }}
                        />
                      </div>
                      <div
                        className={`mt-2.5 flex justify-between font-tabular text-xs ${
                          isDark ? 'text-[#D5C8B8]' : 'text-[#846F57]'
                        }`}
                      >
                        <span>2024: {sp.count2024}</span>
                        <span>2025 1-sentabr: {sp.count2025}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
