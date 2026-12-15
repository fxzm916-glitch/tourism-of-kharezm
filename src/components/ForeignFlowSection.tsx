import { useState } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  FOREIGN_FLOW_8M,
  FOREIGN_FLOW_ANNUAL,
  FOREIGN_FLOW_COMBINED,
  IMAGES,
  formatUzNumber,
} from '../data/khorezmData';
import { SectionBackdrop } from './SectionBackdrop';

type FlowTab = 'combined' | 'annual' | 'eightMonth';
type ChartKind = 'bar' | 'line';

interface TooltipPayloadItem {
  name?: string;
  value?: number;
  payload?: { period: string; note?: string; label?: string };
}

function CustomFlowTooltip({
  active,
  payload,
}: {
  active?: boolean;
  payload?: TooltipPayloadItem[];
}) {
  if (!active || !payload || payload.length === 0) return null;
  const validItems = payload.filter((p) => p.value !== null && p.value !== undefined);
  if (validItems.length === 0) return null;
  const meta = validItems[0].payload;

  return (
    <div className="rounded-md border border-[#D5C8B8]/25 bg-[#58493E] px-4 py-3 text-xs text-[#FFFFFF] shadow-lg">
      <div className="font-medium text-[#D5C8B8]">{meta?.label || meta?.period}</div>
      <div className="mt-1.5 space-y-1">
        {validItems.map((entry, idx) => (
          <div key={idx} className="flex items-center justify-between gap-4">
            <span className="text-[#D5C8B8]">{entry.name}:</span>
            <span className="font-tabular font-semibold text-[#FFFFFF]">
              {formatUzNumber(Number(entry.value), 1)} ming
            </span>
          </div>
        ))}
      </div>
      {meta?.note && <div className="mt-1.5 text-[11px] text-[#D5C8B8]">{meta.note}</div>}
    </div>
  );
}

export function ForeignFlowSection() {
  const [activeTab, setActiveTab] = useState<FlowTab>('combined');
  const [chartKind, setChartKind] = useState<ChartKind>('bar');
  const [showAnnualSeries, setShowAnnualSeries] = useState(true);
  const [showEightMonthSeries, setShowEightMonthSeries] = useState(true);

  const singleSeriesData = activeTab === 'annual' ? FOREIGN_FLOW_ANNUAL : FOREIGN_FLOW_8M;

  return (
    <section id="oqim" className="relative overflow-hidden bg-[#F2ECE4] py-20 lg:py-28">
      <SectionBackdrop
        imageSrc={IMAGES.kaltaMinor}
        alt="Xiva Kalta Minor minorasi foni"
        tone="alabaster"
      />

      <div className="relative z-10 mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#58493E]/18 pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-tabular text-xs font-medium tracking-wide text-[#846F57]">
              01 · Xorijiy turistlar oqimi · 2023–2025
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#58493E] sm:text-4xl">
              Xalqaro tashriflar ikki yil ketma-ket keskin o‘smoqda
            </h2>
          </div>

          {/* Interactive Controls */}
          <div className="flex flex-wrap items-center gap-3">
            <div
              role="tablist"
              aria-label="Davrni tanlash"
              className="inline-flex rounded-md border border-[#58493E]/15 bg-[#FFFFFF] p-1"
            >
              {(
                [
                  { id: 'combined', label: 'Umumiy' },
                  { id: 'annual', label: '2023–2024 (yillik)' },
                  { id: 'eightMonth', label: '2024–2025 (8 oy)' },
                ] as { id: FlowTab; label: string }[]
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`rounded px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    activeTab === tab.id
                      ? 'bg-[#283D59] text-[#FFFFFF]'
                      : 'text-[#846F57] hover:text-[#58493E]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="inline-flex rounded-md border border-[#58493E]/15 bg-[#FFFFFF] p-1">
              <button
                type="button"
                onClick={() => setChartKind('bar')}
                className={`rounded px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  chartKind === 'bar'
                    ? 'bg-[#58493E] text-[#FFFFFF]'
                    : 'text-[#846F57] hover:text-[#58493E]'
                }`}
              >
                Ustunli
              </button>
              <button
                type="button"
                onClick={() => setChartKind('line')}
                className={`rounded px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  chartKind === 'line'
                    ? 'bg-[#58493E] text-[#FFFFFF]'
                    : 'text-[#846F57] hover:text-[#58493E]'
                }`}
              >
                Chiziqli
              </button>
            </div>
          </div>
        </div>

        {/* Main Asymmetric Content: 8-col Chart + 4-col Editorial Breakdown */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="rounded-lg border border-[#58493E]/14 bg-[#FFFFFF] p-6 sm:p-8 lg:col-span-8">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-6">
              <div>
                <h3 className="font-sans text-base font-semibold text-[#58493E]">
                  {activeTab === 'combined'
                    ? 'Yillik va 8 oylik xorijiy turistlar dinamikasi (ming kishi)'
                    : activeTab === 'annual'
                      ? 'Yillik o‘sish taqqoslashi: 2023 va 2024-yillar (ming kishi)'
                      : 'Yanvar–avgust oylari qiyosiy natijasi: 2024 va 2025 (ming kishi)'}
                </h3>
                <p className="mt-1 text-xs text-[#846F57]">
                  Tafsilotlarni ko‘rish uchun ustun yoki nuqta ustiga bosing
                </p>
              </div>

              {activeTab === 'combined' && (
                <div className="flex items-center gap-3 text-xs">
                  <button
                    type="button"
                    onClick={() => {
                      if (showAnnualSeries && !showEightMonthSeries) return;
                      setShowAnnualSeries((v) => !v);
                    }}
                    className={`flex items-center gap-2 rounded border px-2.5 py-1 transition-opacity cursor-pointer ${
                      showAnnualSeries
                        ? 'border-[#283D59]/30 bg-[#F2ECE4] text-[#58493E]'
                        : 'border-[#58493E]/15 text-[#846F57] opacity-50'
                    }`}
                  >
                    <span className="h-2.5 w-2.5 rounded-xs bg-[#283D59]" aria-hidden="true" />
                    <span>To‘liq yil</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (showEightMonthSeries && !showAnnualSeries) return;
                      setShowEightMonthSeries((v) => !v);
                    }}
                    className={`flex items-center gap-2 rounded border px-2.5 py-1 transition-opacity cursor-pointer ${
                      showEightMonthSeries
                        ? 'border-[#967F63]/40 bg-[#D5C8B8]/40 text-[#58493E]'
                        : 'border-[#58493E]/15 text-[#846F57] opacity-50'
                    }`}
                  >
                    <span className="h-2.5 w-2.5 rounded-xs bg-[#967F63]" aria-hidden="true" />
                    <span>Yanvar–avgust (8 oy)</span>
                  </button>
                </div>
              )}
            </div>

            <div className="h-[340px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                {activeTab === 'combined' ? (
                  chartKind === 'bar' ? (
                    <BarChart
                      data={FOREIGN_FLOW_COMBINED}
                      margin={{ top: 12, right: 16, left: 0, bottom: 8 }}
                      barGap={8}
                    >
                      <CartesianGrid strokeDasharray="3 3" stroke="#D5C8B8" vertical={false} />
                      <XAxis
                        dataKey="period"
                        tick={{ fill: '#58493E', fontSize: 12 }}
                        axisLine={{ stroke: '#D5C8B8' }}
                        tickLine={false}
                      />
                      <YAxis
                        tick={{ fill: '#846F57', fontSize: 12, fontFamily: 'IBM Plex Mono' }}
                        axisLine={false}
                        tickLine={false}
                        unit=" m"
                      />
                      <Tooltip content={<CustomFlowTooltip />} cursor={{ fill: '#F2ECE4' }} />
                      {showAnnualSeries && (
                        <Bar
                          dataKey="annual"
                          name="To‘liq yil"
                          fill="#283D59"
                          radius={[4, 4, 0, 0]}
                          maxBarSize={68}
                        />
                      )}
                      {showEightMonthSeries && (
                        <Bar
                          dataKey="eightMonth"
                          name="Yanvar–avgust"
                          fill="#967F63"
                          radius={[4, 4, 0, 0]}
                          maxBarSize={68}
                        />
                      )}
                    </BarChart>
                  ) : (
                    <LineChart
                      data={FOREIGN_FLOW_COMBINED}
                      margin={{ top: 12, right: 16, left: 0, bottom: 8 }}
                    >
                      <CartesianGrid strokeDasharray="3 3" stroke="#D5C8B8" vertical={false} />
                      <XAxis
                        dataKey="period"
                        tick={{ fill: '#58493E', fontSize: 12 }}
                        axisLine={{ stroke: '#D5C8B8' }}
                        tickLine={false}
                      />
                      <YAxis
                        tick={{ fill: '#846F57', fontSize: 12, fontFamily: 'IBM Plex Mono' }}
                        axisLine={false}
                        tickLine={false}
                        unit=" m"
                      />
                      <Tooltip content={<CustomFlowTooltip />} />
                      {showAnnualSeries && (
                        <Line
                          type="monotone"
                          dataKey="annual"
                          name="To‘liq yil"
                          stroke="#283D59"
                          strokeWidth={3}
                          connectNulls
                          dot={{ r: 6, fill: '#283D59', stroke: '#FFFFFF', strokeWidth: 2 }}
                          activeDot={{ r: 8 }}
                        />
                      )}
                      {showEightMonthSeries && (
                        <Line
                          type="monotone"
                          dataKey="eightMonth"
                          name="Yanvar–avgust"
                          stroke="#967F63"
                          strokeWidth={3}
                          connectNulls
                          dot={{ r: 6, fill: '#967F63', stroke: '#FFFFFF', strokeWidth: 2 }}
                          activeDot={{ r: 8 }}
                        />
                      )}
                    </LineChart>
                  )
                ) : chartKind === 'bar' ? (
                  <BarChart
                    data={singleSeriesData}
                    margin={{ top: 12, right: 16, left: 0, bottom: 8 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="#D5C8B8" vertical={false} />
                    <XAxis
                      dataKey="period"
                      tick={{ fill: '#58493E', fontSize: 13 }}
                      axisLine={{ stroke: '#D5C8B8' }}
                      tickLine={false}
                    />
                    <YAxis
                      tick={{ fill: '#846F57', fontSize: 12, fontFamily: 'IBM Plex Mono' }}
                      axisLine={false}
                      tickLine={false}
                      unit=" m"
                    />
                    <Tooltip content={<CustomFlowTooltip />} cursor={{ fill: '#F2ECE4' }} />
                    <Bar
                      dataKey="tourists"
                      name="Xorijiy turistlar"
                      radius={[4, 4, 0, 0]}
                      maxBarSize={96}
                    >
                      {singleSeriesData.map((_, index) => (
                        <Cell
                          key={index}
                          fill={index === 0 ? '#283D59' : '#967F63'}
                        />
                      ))}
                    </Bar>
                  </BarChart>
                ) : (
                  <LineChart
                    data={singleSeriesData}
                    margin={{ top: 12, right: 16, left: 0, bottom: 8 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="#D5C8B8" vertical={false} />
                    <XAxis
                      dataKey="period"
                      tick={{ fill: '#58493E', fontSize: 13 }}
                      axisLine={{ stroke: '#D5C8B8' }}
                      tickLine={false}
                    />
                    <YAxis
                      tick={{ fill: '#846F57', fontSize: 12, fontFamily: 'IBM Plex Mono' }}
                      axisLine={false}
                      tickLine={false}
                      unit=" m"
                    />
                    <Tooltip content={<CustomFlowTooltip />} />
                    <Line
                      type="monotone"
                      dataKey="tourists"
                      name="Xorijiy turistlar"
                      stroke="#967F63"
                      strokeWidth={3}
                      dot={{ r: 6, fill: '#58493E', stroke: '#FFFFFF', strokeWidth: 2 }}
                      activeDot={{ r: 8 }}
                    />
                  </LineChart>
                )}
              </ResponsiveContainer>
            </div>
          </div>

          {/* Editorial Right Rail */}
          <div className="flex flex-col justify-between gap-6 lg:col-span-4">
            <div className="rounded-lg border border-[#58493E]/14 bg-[#FFFFFF] p-6">
              <div className="text-xs font-medium text-[#846F57]">2025-yil yanvar–avgust sur’ati</div>
              <div className="mt-2 font-tabular text-4xl font-semibold text-[#283D59]">154,6%</div>
              <p className="mt-3 text-sm leading-relaxed text-[#846F57]">
                2025-yilning dastlabki sakkiz oyida Xorazmga kelgan xorijiy turistlar soni{' '}
                <strong className="font-tabular font-semibold text-[#58493E]">1 498,2 ming</strong>{' '}
                nafarga yetib, 2024-yilning mos davriga (
                <span className="font-tabular text-[#58493E]">968,8 ming</span>) nisbatan{' '}
                <strong className="font-tabular font-semibold text-[#58493E]">54,6%</strong> ga
                oshgan.
              </p>
            </div>

            <div className="rounded-lg border border-[#58493E] bg-[#58493E] p-6 text-[#FFFFFF]">
              <div className="text-xs font-medium text-[#D5C8B8]">Yillik qiyoslash (2023 → 2024)</div>
              <div className="mt-4 space-y-4">
                <div className="flex items-baseline justify-between border-b border-[#D5C8B8]/20 pb-3">
                  <span className="text-sm text-[#D5C8B8]">2023-yil</span>
                  <span className="font-tabular text-lg font-medium">564,7 ming</span>
                </div>
                <div className="flex items-baseline justify-between border-b border-[#D5C8B8]/20 pb-3">
                  <span className="text-sm text-[#D5C8B8]">2024-yil</span>
                  <span className="font-tabular text-lg font-semibold text-[#FFFFFF]">
                    1 136,9 ming
                  </span>
                </div>
                <div className="flex items-baseline justify-between">
                  <span className="text-sm text-[#D5C8B8]">O‘sish indeksi</span>
                  <span className="font-tabular text-xl font-semibold text-[#D5C8B8]">201,3%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
