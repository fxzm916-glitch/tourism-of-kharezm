import { useState } from 'react';
import { Download, Printer } from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { IMAGES, TARGETS_2026_PQ394, Target2026Item, formatUzNumber } from '../data/khorezmData';
import { downloadKhorezmCsv, triggerPdfPrintReport } from '../utils/exportReport';
import { SectionBackdrop } from './SectionBackdrop';

const BENCHMARK_2026_DATA = [
  {
    name: '2023 (amalda)',
    value: 564.7,
    kind: 'Amalda',
    fill: '#846F57',
    caption: '2023-yil to‘liq amaldagi natija',
  },
  {
    name: '2024 (amalda)',
    value: 1136.9,
    kind: 'Amalda',
    fill: '#58493E',
    caption: '2024-yil to‘liq amaldagi natija',
  },
  {
    name: '2025 yan–avg',
    value: 1498.2,
    kind: 'Amalda (8 oy)',
    fill: '#283D59',
    caption: '2025-yil 8 oylik amaldagi natija (2026 rejasining 83,2%)',
  },
  {
    name: '2026 (PQ-394 reja)',
    value: 1800.0,
    kind: 'Maqsadli reja',
    fill: '#967F63',
    caption: 'PQ-394-son qaror bo‘yicha 2026-yil rejasi (amaldagi natija emas)',
  },
];

type TargetCategoryFilter = 'Barchasi' | Target2026Item['category'];

export function OutlookSection() {
  const [showRefLine, setShowRefLine] = useState(true);
  const [targetFilter, setTargetFilter] = useState<TargetCategoryFilter>('Barchasi');

  const visibleTargets =
    targetFilter === 'Barchasi'
      ? TARGETS_2026_PQ394
      : TARGETS_2026_PQ394.filter((t) => t.category === targetFilter);

  return (
    <section id="istiqbol" className="relative overflow-hidden bg-[#F2ECE4] py-20 lg:py-28">
      <SectionBackdrop
        imageSrc={IMAGES.ayazKala}
        alt="Qadimgi Xorazm Ayaz-Qal’a ufqi"
        tone="alabaster"
      />

      <div className="relative z-10 mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-[#58493E]/18 pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-tabular text-xs font-medium tracking-wide text-[#846F57]">
              06 · Istiqbol va 2026-yil maqsadli ko‘rsatkichlari · PQ-394 (LEX.UZ)
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#58493E] sm:text-4xl">
              Amaldagi natijalar va 2026-yil strategik rejasi qiyosi
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setShowRefLine((v) => !v)}
            className={`self-start rounded-md border px-3.5 py-2 text-xs font-medium whitespace-nowrap transition-colors cursor-pointer lg:self-auto ${
              showRefLine
                ? 'border-[#283D59] bg-[#283D59] text-[#FFFFFF]'
                : 'border-[#58493E]/20 bg-[#FFFFFF] text-[#58493E]'
            }`}
          >
            {showRefLine ? '2026 reja chizig‘i (1 800 m): Yoqilgan' : '2026 reja chizig‘i: O‘chirilgan'}
          </button>
        </div>

        {/* Main Comparative Chart (Actual vs 2026 Plan) + Export Card */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="rounded-lg border border-[#58493E]/14 bg-[#FFFFFF] p-6 sm:p-8 lg:col-span-7">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-sans text-base font-semibold text-[#58493E]">
                Xorijiy turistlar: amaldagi ko‘rsatkichlar va 2026-yil rejasi (ming kishi)
              </h3>
              <div className="flex items-center gap-4 text-xs text-[#846F57]">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-xs bg-[#283D59]" aria-hidden="true" />
                  <span>Amalda</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-xs bg-[#967F63]" aria-hidden="true" />
                  <span>2026 rejasi (PQ-394)</span>
                </span>
              </div>
            </div>

            <div className="mt-6 h-[320px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={BENCHMARK_2026_DATA}
                  margin={{ top: 18, right: 16, left: 0, bottom: 10 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#D5C8B8" vertical={false} />
                  <XAxis
                    dataKey="name"
                    tick={{ fill: '#58493E', fontSize: 12 }}
                    axisLine={{ stroke: '#D5C8B8' }}
                    tickLine={false}
                  />
                  <YAxis
                    domain={[0, 1950]}
                    tick={{ fill: '#846F57', fontSize: 12, fontFamily: 'IBM Plex Mono' }}
                    axisLine={false}
                    tickLine={false}
                    unit=" m"
                  />
                  <Tooltip
                    cursor={{ fill: '#F2ECE4' }}
                    content={({ active, payload }) => {
                      if (!active || !payload?.length) return null;
                      const row = payload[0].payload;
                      return (
                        <div className="rounded-md bg-[#58493E] px-3.5 py-2.5 text-xs text-[#FFFFFF] shadow-lg">
                          <div className="text-[#D5C8B8]">
                            {row.name} · {row.kind}
                          </div>
                          <div className="mt-1 font-tabular text-sm font-semibold">
                            {formatUzNumber(row.value, 1)} ming turist
                          </div>
                          <div className="mt-0.5 text-[11px] text-[#D5C8B8]">{row.caption}</div>
                        </div>
                      );
                    }}
                  />
                  {showRefLine && (
                    <ReferenceLine
                      y={1800}
                      stroke="#283D59"
                      strokeDasharray="5 5"
                      label={{
                        value: 'PQ-394 maqsadi: 1 800 m',
                        position: 'insideTopLeft',
                        fill: '#283D59',
                        fontSize: 11,
                        fontFamily: 'IBM Plex Mono',
                      }}
                    />
                  )}
                  <Bar dataKey="value" radius={[4, 4, 0, 0]} maxBarSize={78}>
                    {BENCHMARK_2026_DATA.map((entry, idx) => (
                      <Cell key={idx} fill={entry.fill} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>

            <p className="mt-4 border-t border-[#58493E]/12 pt-4 text-xs leading-relaxed text-[#846F57]">
              Eslatma: 2024-yil 15-noyabrdagi PQ-394-son qaror ko‘rsatkichlari 2026-yil uchun
              belgilangan maqsadli reja bo‘lib, amaldagi yakuniy natija emas (Manba: LEX.UZ).
            </p>
          </div>

          {/* Right: 2026 Headline Highlights + Quick Export Console */}
          <div className="flex flex-col justify-between gap-6 lg:col-span-5">
            <div className="rounded-lg border border-[#58493E]/14 bg-[#FFFFFF] p-6">
              <div className="text-xs font-medium text-[#283D59]">
                PQ-394 asosiy strategik marralari (2026-yil rejasi)
              </div>
              <div className="mt-5 grid grid-cols-2 gap-4">
                <div className="rounded bg-[#D5C8B8]/45 p-4">
                  <div className="font-tabular text-2xl font-semibold text-[#58493E]">700 mln $</div>
                  <div className="mt-1 text-xs text-[#846F57]">Turizm xizmatlari eksporti</div>
                </div>
                <div className="rounded bg-[#D5C8B8]/45 p-4">
                  <div className="font-tabular text-2xl font-semibold text-[#58493E]">5 000 000</div>
                  <div className="mt-1 text-xs text-[#846F57]">Ichki turistlar rejasi</div>
                </div>
                <div className="rounded border border-[#58493E]/12 bg-[#F2ECE4] p-4">
                  <div className="font-tabular text-2xl font-semibold text-[#283D59]">+1 260</div>
                  <div className="mt-1 text-xs text-[#846F57]">
                    Qo‘shimcha o‘rin (900 + 280 + 80)
                  </div>
                </div>
                <div className="rounded border border-[#58493E]/12 bg-[#F2ECE4] p-4">
                  <div className="font-tabular text-2xl font-semibold text-[#967F63]">+65 / +35</div>
                  <div className="mt-1 text-xs text-[#846F57]">
                    Yangi obyekt / operator-agent
                  </div>
                </div>
              </div>
            </div>

            {/* Inline Quick Dataset Export */}
            <div className="rounded-lg border border-[#58493E] bg-[#58493E] p-6 text-[#FFFFFF] no-print">
              <div className="text-xs font-medium text-[#D5C8B8]">Tezkor ma’lumotlar eksporti</div>
              <p className="mt-1.5 text-sm leading-relaxed text-[#F2ECE4]">
                2023–2026-yillar jadvallari, PQ-394 rejasi va 2026-yil reyestrlarini CSV yoki chop
                etishga mos PDF formatida yuklab oling.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => downloadKhorezmCsv('flow')}
                  className="inline-flex items-center gap-2 rounded-md bg-[#283D59] px-4 py-2 text-xs font-semibold text-[#FFFFFF] transition-colors hover:bg-[#1E2F46] whitespace-nowrap cursor-pointer"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Oqim va 2026 rejasi (CSV)</span>
                </button>
                <button
                  type="button"
                  onClick={() => downloadKhorezmCsv('infrastructure')}
                  className="inline-flex items-center gap-2 rounded-md border border-[#D5C8B8]/40 px-4 py-2 text-xs font-medium text-[#FFFFFF] transition-colors hover:border-[#FFFFFF] hover:bg-[#846F57] whitespace-nowrap cursor-pointer"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Infratuzilma 24–26 (CSV)</span>
                </button>
                <button
                  type="button"
                  onClick={triggerPdfPrintReport}
                  className="inline-flex items-center gap-2 rounded-md border border-[#D5C8B8]/40 px-4 py-2 text-xs font-medium text-[#FFFFFF] transition-colors hover:border-[#FFFFFF] hover:bg-[#846F57] whitespace-nowrap cursor-pointer"
                >
                  <Printer className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>PDF chop etish</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Full 8-Indicator PQ-394 Target Ledger */}
        <div className="mt-10 rounded-lg border border-[#58493E]/15 bg-[#FFFFFF] p-6 sm:p-7">
          <div className="flex flex-col gap-4 border-b border-[#58493E]/12 pb-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="font-display text-2xl font-semibold text-[#58493E]">
                PQ-394-son qaror: 2026-yil maqsadli ko‘rsatkichlari jadvali
              </h3>
              <p className="mt-1 text-xs text-[#846F57]">
                O‘zbekiston Respublikasi Prezidentining 2024-yil 15-noyabrdagi PQ-394-son qarori
                (reja ko‘rsatkichlari, amaldagi natijalar emas · LEX.UZ)
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-1 rounded-md border border-[#58493E]/14 bg-[#F2ECE4] p-1">
              {(
                [
                  'Barchasi',
                  'Oqim va eksport',
                  'Infratuzilma o‘rinlari',
                  'Bozor kengayishi',
                ] as TargetCategoryFilter[]
              ).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setTargetFilter(cat)}
                  className={`rounded px-2.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                    targetFilter === cat
                      ? 'bg-[#283D59] text-[#FFFFFF]'
                      : 'text-[#846F57] hover:text-[#58493E]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {visibleTargets.map((target) => (
              <div
                key={target.id}
                className="flex flex-col justify-between rounded-md border border-[#58493E]/14 bg-[#F2ECE4] p-4"
              >
                <div>
                  <div className="text-[11px] text-[#283D59]">{target.category}</div>
                  <div className="mt-2 font-tabular text-2xl font-semibold text-[#58493E]">
                    {target.valueDisplay}
                  </div>
                  <div className="mt-1 text-sm font-semibold text-[#58493E]">{target.label}</div>
                </div>
                <p className="mt-2.5 text-xs leading-relaxed text-[#846F57]">{target.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
