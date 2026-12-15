import { useMemo, useState } from 'react';
import { ArrowUpDown } from 'lucide-react';
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';
import {
  ACCOMMODATION_2026_STRUCTURAL_NOTES,
  ACCOMMODATION_DATA,
  ACCOMMODATION_TOTALS,
  IMAGES,
  formatSignedDelta,
  formatUzNumber,
} from '../data/khorezmData';
import { SectionBackdrop } from './SectionBackdrop';

type MetricKey = 'objects' | 'rooms' | 'beds';
type PeriodKey = '2026' | '2025' | '2024';
type SortField = 'name' | 'val2024' | 'val2025' | 'val2026' | 'delta';

const METRIC_LABELS: Record<MetricKey, string> = {
  objects: 'Obyektlar',
  rooms: 'Xonalar',
  beds: 'O‘rinlar',
};

const PERIOD_LABELS: Record<PeriodKey, string> = {
  '2026': '2026 (1-yanvar)',
  '2025': '2025 (1-sentabr)',
  '2024': '2024 (yakun)',
};

export function InfrastructureSection() {
  const [metric, setMetric] = useState<MetricKey>('objects');
  const [period, setPeriod] = useState<PeriodKey>('2026');
  const [selectedGroup, setSelectedGroup] = useState<string>('all');
  const [sortField, setSortField] = useState<SortField>('val2026');
  const [sortAsc, setSortAsc] = useState(false);

  const getVal = (
    row: (typeof ACCOMMODATION_DATA)[number],
    m: MetricKey,
    p: PeriodKey
  ): number | null => {
    if (m === 'objects') {
      if (p === '2024') return row.objects2024;
      if (p === '2025') return row.objects2025;
      return row.objects2026;
    }
    if (m === 'rooms') {
      if (p === '2024') return row.rooms2024;
      if (p === '2025') return row.rooms2025;
      return row.rooms2026;
    }
    if (p === '2024') return row.beds2024;
    if (p === '2025') return row.beds2025;
    return row.beds2026;
  };

  const donutData = useMemo(() => {
    return ACCOMMODATION_DATA.map((item) => ({
      id: item.id,
      group: item.group,
      name: item.shortName,
      fullName: item.name,
      value: getVal(item, metric, period) ?? 0,
      color: item.color,
    })).filter((d) => d.value > 0);
  }, [metric, period]);

  const totalForCurrent = useMemo(() => {
    if (metric === 'objects') {
      if (period === '2026') return ACCOMMODATION_TOTALS.objects2026;
      if (period === '2025') return ACCOMMODATION_TOTALS.objects2025;
      return ACCOMMODATION_TOTALS.objects2024;
    }
    if (metric === 'rooms') {
      if (period === '2026') return ACCOMMODATION_TOTALS.rooms2026;
      if (period === '2025') return ACCOMMODATION_TOTALS.rooms2025;
      return ACCOMMODATION_TOTALS.rooms2024;
    }
    if (period === '2026') return ACCOMMODATION_TOTALS.beds2026;
    if (period === '2025') return ACCOMMODATION_TOTALS.beds2025;
    return ACCOMMODATION_TOTALS.beds2024;
  }, [metric, period]);

  const filteredAndSortedRows = useMemo(() => {
    const base =
      selectedGroup === 'all'
        ? ACCOMMODATION_DATA
        : ACCOMMODATION_DATA.filter((r) => r.group === selectedGroup);

    return [...base].sort((a, b) => {
      const a24 = getVal(a, metric, '2024');
      const b24 = getVal(b, metric, '2024');
      const a25 = getVal(a, metric, '2025');
      const b25 = getVal(b, metric, '2025');
      const a26 = getVal(a, metric, '2026');
      const b26 = getVal(b, metric, '2026');
      const aDelta = a24 !== null && a26 !== null ? a26 - a24 : -Infinity;
      const bDelta = b24 !== null && b26 !== null ? b26 - b24 : -Infinity;

      let cmp = 0;
      if (sortField === 'name') cmp = a.name.localeCompare(b.name, 'uz');
      else if (sortField === 'val2024') cmp = (a24 ?? -1) - (b24 ?? -1);
      else if (sortField === 'val2025') cmp = (a25 ?? -1) - (b25 ?? -1);
      else if (sortField === 'val2026') cmp = (a26 ?? -1) - (b26 ?? -1);
      else cmp = aDelta - bDelta;

      return sortAsc ? cmp : -cmp;
    });
  }, [selectedGroup, metric, sortField, sortAsc]);

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortAsc((prev) => !prev);
    } else {
      setSortField(field);
      setSortAsc(field === 'name');
    }
  };

  return (
    <section id="infratuzilma" className="relative overflow-hidden bg-[#D5C8B8] py-20 lg:py-28">
      <SectionBackdrop
        imageSrc={IMAGES.toshHovli}
        alt="Tosh-Hovli saroy me’morchiligi foni"
        tone="mist"
      />

      <div className="relative z-10 mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        {/* Header & metric/period selectors */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#58493E]/20 pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-tabular text-xs font-medium tracking-wide text-[#58493E]">
              03 · Infratuzilma va joylashtirish vositalari · 2024–2026
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#58493E] sm:text-4xl">
              2026-yil 1-yanvar holatiga 286 ta obyekt va 8 015 ta o‘rin
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex rounded-md border border-[#58493E]/18 bg-[#FFFFFF] p-1">
              {(['objects', 'rooms', 'beds'] as MetricKey[]).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setMetric(m)}
                  className={`rounded px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    metric === m
                      ? 'bg-[#283D59] text-[#FFFFFF]'
                      : 'text-[#846F57] hover:text-[#58493E]'
                  }`}
                >
                  {METRIC_LABELS[m]}
                </button>
              ))}
            </div>

            <div className="inline-flex rounded-md border border-[#58493E]/18 bg-[#FFFFFF] p-1">
              {(['2026', '2025', '2024'] as PeriodKey[]).map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setPeriod(p)}
                  className={`rounded px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    period === p
                      ? 'bg-[#58493E] text-[#FFFFFF]'
                      : 'text-[#846F57] hover:text-[#58493E]'
                  }`}
                >
                  {PERIOD_LABELS[p]}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Interactive Donut + Filterable/Sortable 3-Period Comparison Table */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Donut Chart */}
          <div className="rounded-lg border border-[#58493E]/16 bg-[#FFFFFF] p-6 sm:p-7 lg:col-span-5">
            <div className="flex items-baseline justify-between gap-2">
              <h3 className="font-sans text-base font-semibold text-[#58493E]">
                {METRIC_LABELS[metric]} ulushi ({PERIOD_LABELS[period]})
              </h3>
              <span className="font-tabular text-xs text-[#846F57]">
                Jami: {formatUzNumber(totalForCurrent)}
              </span>
            </div>

            <div className="relative mt-4 h-[250px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={donutData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={68}
                    outerRadius={102}
                    paddingAngle={2}
                    onClick={(_, index) => {
                      const clicked = donutData[index];
                      if (!clicked) return;
                      setSelectedGroup((prev) => (prev === clicked.group ? 'all' : clicked.group));
                    }}
                  >
                    {donutData.map((entry) => (
                      <Cell
                        key={entry.id}
                        fill={entry.color}
                        opacity={
                          selectedGroup === 'all' || selectedGroup === entry.group ? 1 : 0.3
                        }
                        className="cursor-pointer outline-none"
                      />
                    ))}
                  </Pie>
                  <Tooltip
                    content={({ active, payload }) => {
                      if (!active || !payload?.length) return null;
                      const d = payload[0].payload;
                      const pct = ((d.value / totalForCurrent) * 100).toFixed(1).replace('.', ',');
                      return (
                        <div className="rounded-md bg-[#58493E] px-3.5 py-2.5 text-xs text-[#FFFFFF] shadow-lg">
                          <div className="font-medium text-[#D5C8B8]">{d.name}</div>
                          <div className="mt-1 font-tabular text-sm font-semibold">
                            {formatUzNumber(d.value)} ({pct}%)
                          </div>
                        </div>
                      );
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
              <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
                <span className="font-tabular text-2xl font-semibold text-[#58493E]">
                  {formatUzNumber(totalForCurrent)}
                </span>
                <span className="text-xs text-[#846F57]">{METRIC_LABELS[metric]}</span>
              </div>
            </div>

            {/* Interactive legend filtering table */}
            <div className="mt-4 space-y-2 border-t border-[#58493E]/12 pt-4">
              {donutData.map((item) => {
                const pct = ((item.value / totalForCurrent) * 100).toFixed(1).replace('.', ',');
                const isSelected = selectedGroup === item.group;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() =>
                      setSelectedGroup((prev) => (prev === item.group ? 'all' : item.group))
                    }
                    className={`flex w-full items-center justify-between rounded px-2.5 py-1.5 text-left text-xs transition-colors cursor-pointer ${
                      isSelected ? 'bg-[#D5C8B8]/55 font-semibold' : 'hover:bg-[#F2ECE4]'
                    }`}
                  >
                    <span className="flex items-center gap-2.5 text-[#58493E]">
                      <span
                        className="h-2.5 w-2.5 shrink-0 rounded-xs"
                        style={{ backgroundColor: item.color }}
                        aria-hidden="true"
                      />
                      <span>{item.name}</span>
                    </span>
                    <span className="font-tabular text-[#846F57]">
                      {formatUzNumber(item.value)} · {pct}%
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Filterable & Sortable 3-Period Table */}
          <div className="flex flex-col justify-between rounded-lg border border-[#58493E]/16 bg-[#FFFFFF] p-6 sm:p-7 lg:col-span-7">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4">
                <h3 className="font-sans text-base font-semibold text-[#58493E]">
                  2024 → 2025 → 2026 qiyosiy jadvali ({METRIC_LABELS[metric]})
                </h3>

                {/* Category filter buttons */}
                <div className="flex flex-wrap items-center gap-1.5">
                  {[
                    { id: 'all', label: 'Barchasi' },
                    { id: 'mehmonxona', label: 'Mehmonxonalar' },
                    { id: 'oilaviy', label: 'Oilaviy uylar' },
                    { id: 'xostel', label: 'Xostellar' },
                    { id: 'boshqa', label: 'Boshqa' },
                  ].map((f) => (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => setSelectedGroup(f.id)}
                      className={`rounded px-2.5 py-1 text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                        selectedGroup === f.id
                          ? 'bg-[#283D59] text-[#FFFFFF]'
                          : 'bg-[#F2ECE4] text-[#846F57] hover:text-[#58493E]'
                      }`}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full min-w-[580px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-y border-[#58493E]/15 text-xs font-medium text-[#846F57]">
                      <th className="py-3 pr-3">
                        <button
                          type="button"
                          onClick={() => handleSort('name')}
                          className="inline-flex items-center gap-1 hover:text-[#58493E] cursor-pointer"
                        >
                          <span>Joylashtirish vositasi</span>
                          <ArrowUpDown className="h-3 w-3" aria-hidden="true" />
                        </button>
                      </th>
                      <th className="py-3 px-2 text-right">
                        <button
                          type="button"
                          onClick={() => handleSort('val2024')}
                          className="inline-flex items-center gap-1 hover:text-[#58493E] cursor-pointer"
                        >
                          <span>2024</span>
                          <ArrowUpDown className="h-3 w-3" aria-hidden="true" />
                        </button>
                      </th>
                      <th className="py-3 px-2 text-right">
                        <button
                          type="button"
                          onClick={() => handleSort('val2025')}
                          className="inline-flex items-center gap-1 hover:text-[#58493E] cursor-pointer"
                        >
                          <span>2025 1-s.</span>
                          <ArrowUpDown className="h-3 w-3" aria-hidden="true" />
                        </button>
                      </th>
                      <th className="py-3 px-2 text-right">
                        <button
                          type="button"
                          onClick={() => handleSort('val2026')}
                          className="inline-flex items-center gap-1 hover:text-[#58493E] cursor-pointer"
                        >
                          <span>2026 1-y.</span>
                          <ArrowUpDown className="h-3 w-3" aria-hidden="true" />
                        </button>
                      </th>
                      <th className="py-3 pl-2 text-right">
                        <button
                          type="button"
                          onClick={() => handleSort('delta')}
                          className="inline-flex items-center gap-1 hover:text-[#58493E] cursor-pointer"
                        >
                          <span>24→26</span>
                          <ArrowUpDown className="h-3 w-3" aria-hidden="true" />
                        </button>
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#58493E]/10">
                    {filteredAndSortedRows.map((row) => {
                      const v24 = getVal(row, metric, '2024');
                      const v25 = getVal(row, metric, '2025');
                      const v26 = getVal(row, metric, '2026');
                      const delta = v24 !== null && v26 !== null ? v26 - v24 : null;
                      return (
                        <tr key={row.id} className="transition-colors hover:bg-[#F2ECE4]">
                          <td className="py-3.5 pr-3 text-xs sm:text-sm font-medium text-[#58493E]">
                            {row.name}
                          </td>
                          <td className="py-3.5 px-2 text-right font-tabular text-xs sm:text-sm text-[#846F57]">
                            {v24 !== null ? formatUzNumber(v24) : 'Ko‘rsatilmagan'}
                          </td>
                          <td className="py-3.5 px-2 text-right font-tabular text-xs sm:text-sm text-[#846F57]">
                            {v25 !== null ? formatUzNumber(v25) : 'Ko‘rsatilmagan'}
                          </td>
                          <td className="py-3.5 px-2 text-right font-tabular text-xs sm:text-sm font-semibold text-[#58493E]">
                            {v26 !== null ? formatUzNumber(v26) : 'Ko‘rsatilmagan'}
                          </td>
                          <td className="py-3.5 pl-2 text-right font-tabular text-xs sm:text-sm font-semibold text-[#283D59]">
                            {formatSignedDelta(delta)}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                  <tfoot>
                    <tr className="border-t-2 border-[#58493E]/25 bg-[#F2ECE4] font-semibold">
                      <td className="py-3.5 pr-3 text-sm text-[#58493E]">JAMI (viloyat bo‘yicha)</td>
                      <td className="py-3.5 px-2 text-right font-tabular text-sm text-[#846F57]">
                        {formatUzNumber(
                          metric === 'objects'
                            ? ACCOMMODATION_TOTALS.objects2024
                            : metric === 'rooms'
                              ? ACCOMMODATION_TOTALS.rooms2024
                              : ACCOMMODATION_TOTALS.beds2024
                        )}
                      </td>
                      <td className="py-3.5 px-2 text-right font-tabular text-sm text-[#846F57]">
                        {formatUzNumber(
                          metric === 'objects'
                            ? ACCOMMODATION_TOTALS.objects2025
                            : metric === 'rooms'
                              ? ACCOMMODATION_TOTALS.rooms2025
                              : ACCOMMODATION_TOTALS.beds2025
                        )}
                      </td>
                      <td className="py-3.5 px-2 text-right font-tabular text-sm text-[#58493E]">
                        {formatUzNumber(
                          metric === 'objects'
                            ? ACCOMMODATION_TOTALS.objects2026
                            : metric === 'rooms'
                              ? ACCOMMODATION_TOTALS.rooms2026
                              : ACCOMMODATION_TOTALS.beds2026
                        )}
                      </td>
                      <td className="py-3.5 pl-2 text-right font-tabular text-sm text-[#283D59]">
                        {metric === 'objects'
                          ? '+43'
                          : metric === 'rooms'
                            ? '+593'
                            : '+1 386'}
                      </td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            </div>

            {/* 2026 Structural Analysis Summary Strip */}
            <div className="mt-6 border-t border-[#58493E]/14 pt-5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div className="text-xs font-semibold text-[#58493E]">
                  2026-yil 1-yanvar tarkibiy tahlili (obyektlar kesimida)
                </div>
                <span className="text-[11px] text-[#846F57]">
                  Manba: «Yashil iqtisodiyot va taraqqiyot», 2026-yil oktabr, 10-son, IV-qism
                </span>
              </div>
              <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {ACCOMMODATION_2026_STRUCTURAL_NOTES.map((item) => (
                  <div
                    key={item.label}
                    className="rounded border border-[#58493E]/12 bg-[#F2ECE4] px-3 py-2.5"
                  >
                    <div className="font-tabular text-base font-semibold text-[#283D59]">
                      {item.share}
                    </div>
                    <div className="mt-0.5 text-[11px] font-medium text-[#58493E] leading-snug">
                      {item.label}
                    </div>
                    <div className="mt-0.5 font-tabular text-[11px] text-[#846F57]">
                      {item.count}
                    </div>
                  </div>
                ))}
              </div>
              <p className="mt-3 text-xs leading-relaxed text-[#846F57]">
                Xorazm joylashtirish infratuzilmasining yarmidan ortig‘i (53,1%) oilaviy mehmon
                uylari hisobiga shakllangan; o‘rinlar fondi esa 2024-yil yakuniga nisbatan +1 386
                taga oshib, 8 015 taga yetdi.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
