import { useState } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  HOTEL_CAPACITY_BUCKETS,
  IMAGES,
  STAR_RATINGS_DATA,
  formatSignedDelta,
} from '../data/khorezmData';
import { SectionBackdrop } from './SectionBackdrop';

export function CapacitySection() {
  const [show2024, setShow2024] = useState(true);
  const [show2025, setShow2025] = useState(true);

  return (
    <section
      id="sigim"
      className="relative overflow-hidden bg-[#58493E] py-20 text-[#FFFFFF] lg:py-28"
    >
      <SectionBackdrop
        imageSrc={IMAGES.islamKhoja}
        alt="Islomxo‘ja minorasi tungi foni"
        tone="sapphire"
      />

      <div className="relative z-10 mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#D5C8B8]/20 pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-tabular text-xs font-medium tracking-wide text-[#D5C8B8]">
              04 · Mehmonxonalar sig‘imi va yulduzli toifalar
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#FFFFFF] sm:text-4xl">
              Xonalar sig‘imi taqsimoti va toifalanish dinamikasi
            </h2>
          </div>

          <div className="flex items-center gap-3 text-xs">
            <button
              type="button"
              onClick={() => {
                if (show2024 && !show2025) return;
                setShow2024((v) => !v);
              }}
              className={`flex items-center gap-2 rounded border px-3 py-2 transition-opacity cursor-pointer ${
                show2024
                  ? 'border-[#967F63] bg-[#846F57]/55 text-[#FFFFFF]'
                  : 'border-[#D5C8B8]/20 text-[#D5C8B8] opacity-50'
              }`}
            >
              <span className="h-2.5 w-2.5 rounded-xs bg-[#967F63]" aria-hidden="true" />
              <span>2024-yil yakuni (66 ta)</span>
            </button>
            <button
              type="button"
              onClick={() => {
                if (show2025 && !show2024) return;
                setShow2025((v) => !v);
              }}
              className={`flex items-center gap-2 rounded border px-3 py-2 transition-opacity cursor-pointer ${
                show2025
                  ? 'border-[#D5C8B8] bg-[#D5C8B8]/20 text-[#FFFFFF]'
                  : 'border-[#D5C8B8]/20 text-[#D5C8B8] opacity-50'
              }`}
            >
              <span className="h-2.5 w-2.5 rounded-xs bg-[#D5C8B8]" aria-hidden="true" />
              <span>2025 1-sentabr (74 ta)</span>
            </button>
          </div>
        </div>

        {/* Horizontal Comparative Chart + Bento Grid of Bold Numeric Blocks */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: Comparative Horizontal Bar Chart */}
          <div className="rounded-lg border border-[#D5C8B8]/20 bg-[#846F57]/45 p-6 backdrop-blur-xs sm:p-8 lg:col-span-7">
            <h3 className="font-sans text-base font-semibold text-[#FFFFFF]">
              Xonalar soni toifasi bo‘yicha mehmonxonalar taqsimoti
            </h3>
            <p className="mt-1 text-xs text-[#D5C8B8]">
              Eng yuqori o‘sish 11–20 xonali (+4), 31–50 xonali (+2) va 51–100 xonali (+2)
              segmentlarda kuzatilgan.
            </p>

            <div className="mt-6 h-[340px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  layout="vertical"
                  data={HOTEL_CAPACITY_BUCKETS}
                  margin={{ top: 8, right: 24, left: 10, bottom: 8 }}
                  barGap={4}
                >
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="#D5C8B8"
                    strokeOpacity={0.2}
                    horizontal={false}
                  />
                  <XAxis
                    type="number"
                    tick={{ fill: '#D5C8B8', fontSize: 12, fontFamily: 'IBM Plex Mono' }}
                    axisLine={{ stroke: '#967F63' }}
                    tickLine={false}
                  />
                  <YAxis
                    type="category"
                    dataKey="bracket"
                    width={96}
                    tick={{ fill: '#FFFFFF', fontSize: 12, fontFamily: 'IBM Plex Mono' }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    cursor={{ fill: 'rgba(213,200,184,0.12)' }}
                    content={({ active, payload }) => {
                      if (!active || !payload?.length) return null;
                      const row = payload[0].payload;
                      return (
                        <div className="rounded-md border border-[#D5C8B8]/30 bg-[#58493E] px-3.5 py-2.5 text-xs text-[#FFFFFF] shadow-xl">
                          <div className="font-medium text-[#D5C8B8]">{row.bracket}</div>
                          <div className="mt-1.5 space-y-1 font-tabular">
                            <div>2024-yil: {row.count2024} ta</div>
                            <div>2025 1-sentabr: {row.count2025} ta</div>
                            <div className="text-[#D5C8B8]">
                              O‘zgarish: {formatSignedDelta(row.delta)} ta
                            </div>
                          </div>
                        </div>
                      );
                    }}
                  />
                  {show2024 && (
                    <Bar
                      dataKey="count2024"
                      name="2024-yil"
                      fill="#967F63"
                      radius={[0, 4, 4, 0]}
                      barSize={14}
                    />
                  )}
                  {show2025 && (
                    <Bar
                      dataKey="count2025"
                      name="2025 1-sentabr"
                      fill="#D5C8B8"
                      radius={[0, 4, 4, 0]}
                      barSize={14}
                    />
                  )}
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Right: Asymmetric Bento Grid of Large Numeric Blocks */}
          <div className="grid grid-cols-2 gap-4 lg:col-span-5">
            <div className="col-span-2 rounded-lg border border-[#D5C8B8]/20 bg-[#846F57]/45 p-6">
              <div className="text-xs text-[#D5C8B8]">Mehmonxonalar jami o‘rinlar fondi (2025)</div>
              <div className="mt-2 flex items-baseline justify-between gap-4">
                <span className="font-tabular text-4xl sm:text-5xl font-semibold text-[#FFFFFF]">
                  4 726
                </span>
                <span className="font-tabular text-sm font-medium text-[#D5C8B8]">
                  +779 o‘rin (2024: 3 947)
                </span>
              </div>
            </div>

            <div className="rounded-lg border border-[#D5C8B8]/20 bg-[#846F57]/45 p-5">
              <div className="text-xs text-[#D5C8B8]">Mehmonxonalar</div>
              <div className="mt-3 font-tabular text-3xl font-semibold text-[#FFFFFF]">74</div>
              <div className="mt-1.5 font-tabular text-xs text-[#D5C8B8]">
                2024: 66 · +8 ta
              </div>
            </div>

            <div className="rounded-lg border border-[#D5C8B8]/20 bg-[#846F57]/45 p-5">
              <div className="text-xs text-[#D5C8B8]">Xonalar soni</div>
              <div className="mt-3 font-tabular text-3xl font-semibold text-[#FFFFFF]">2 363</div>
              <div className="mt-1.5 font-tabular text-xs text-[#D5C8B8]">
                2024: 2 017 · +346
              </div>
            </div>

            <div className="col-span-2 rounded-lg border border-[#D5C8B8]/25 bg-[#283D59]/85 p-5">
              <div className="text-xs font-medium text-[#D5C8B8]">
                Yulduzli toifalar taqsimoti (2024 vs 2025 1-sentabr)
              </div>
              <div className="mt-4 grid grid-cols-5 gap-2 border-t border-[#D5C8B8]/20 pt-4 text-center">
                {STAR_RATINGS_DATA.map((s) => (
                  <div key={s.stars} className="space-y-1">
                    <div className="font-tabular text-xs text-[#D5C8B8]">{s.stars}★</div>
                    <div className="font-tabular text-xl font-semibold text-[#FFFFFF]">
                      {s.count2025 !== null ? s.count2025 : '—'}
                    </div>
                    <div className="font-tabular text-[11px] text-[#D5C8B8]/80">
                      2024: {s.count2024 !== null ? s.count2024 : 'yo‘q'}
                    </div>
                  </div>
                ))}
              </div>
              <p className="mt-4 text-xs leading-relaxed text-[#D5C8B8]">
                Eslatma: 2024-yil jadvalida 1, 2 va 4 yulduz ustunlarida qiymatlar ko‘rsatilmagan —
                ularni nol deb qabul qilish mumkin emas. 2026-yil 25-avgustda Mercure Khiva (4★)
                ochilishi bilan 4 yulduzli segment ham shakllandi.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
