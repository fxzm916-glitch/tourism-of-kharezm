import { useEffect, useRef, useState } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { DOMESTIC_TOURISM_2024, IMAGES, formatUzNumber } from '../data/khorezmData';
import { SectionBackdrop } from './SectionBackdrop';

const DOMESTIC_BAR_DATA = [
  { name: '2024-yil rejasi', value: DOMESTIC_TOURISM_2024.plan, color: '#846F57' },
  { name: '2024-yil amalda', value: DOMESTIC_TOURISM_2024.actual, color: '#283D59' },
];

interface RadialGaugeProps {
  percentage: number;
  label: string;
  sublabel: string;
  displayText: string;
  accentColor: string;
}

function RadialGauge({
  percentage,
  label,
  sublabel,
  displayText,
  accentColor,
}: RadialGaugeProps) {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setVisible(true);
      return;
    }
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const radius = 56;
  const circumference = 2 * Math.PI * radius;
  const clampedPct = Math.min(100, Math.max(0, percentage));
  const strokeDashoffset = visible
    ? circumference - (clampedPct / 100) * circumference
    : circumference;

  return (
    <div ref={ref} className="flex flex-col items-center text-center">
      <div className="relative h-36 w-36">
        <svg className="h-full w-full -rotate-90" viewBox="0 0 140 140" aria-hidden="true">
          <circle
            cx="70"
            cy="70"
            r={radius}
            fill="none"
            stroke="#D5C8B8"
            strokeWidth="10"
          />
          <circle
            cx="70"
            cy="70"
            r={radius}
            fill="none"
            stroke={accentColor}
            strokeWidth="10"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            style={{ transition: 'stroke-dashoffset 1s cubic-bezier(0.16, 1, 0.3, 1)' }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="font-tabular text-2xl font-semibold text-[#58493E]">{displayText}</span>
        </div>
      </div>
      <div className="mt-3 text-sm font-semibold text-[#58493E]">{label}</div>
      <div className="mt-0.5 text-xs text-[#846F57]">{sublabel}</div>
    </div>
  );
}

export function DomesticTourismSection() {
  return (
    <section id="ichki-turizm" className="relative overflow-hidden bg-[#FFFFFF] py-20 lg:py-28">
      <SectionBackdrop
        imageSrc={IMAGES.jumaMosque}
        alt="Xiva Juma masjidi ustunlari foni"
        tone="white"
      />

      <div className="relative z-10 mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-tabular text-xs font-medium tracking-wide text-[#846F57]">
            02 · Ichki turizm · Reja va amalda qiyoslash
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#58493E] sm:text-4xl">
            Ichki sayohatlar yillik rejasi 101,5% ga bajarildi
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#846F57] sm:text-base">
            2024-yil yakunlariga ko‘ra Xorazm viloyatida mahalliy sayyohlar oqimi belgilangan
            rejadan 15 ming nafarga ortiq bo‘lib, ichki turizm bozorining barqarorligini tasdiqladi.
          </p>
        </div>

        {/* Two-column layout */}
        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch">
          {/* Left: 2-Column Comparison Chart */}
          <div className="flex flex-col justify-between rounded-lg border border-[#58493E]/14 bg-[#F2ECE4] p-6 sm:p-8 lg:col-span-6">
            <div>
              <h3 className="font-sans text-base font-semibold text-[#58493E]">
                2024-yil yakuni: Reja va amalda taqqoslash (ming kishi)
              </h3>
              <p className="mt-1 text-xs text-[#846F57]">
                Manba: 2024-yil rasmiy PDF hisobot, 8-bet
              </p>
            </div>

            <div className="mt-6 h-[270px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={DOMESTIC_BAR_DATA}
                  margin={{ top: 16, right: 16, left: 0, bottom: 8 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#D5C8B8" vertical={false} />
                  <XAxis
                    dataKey="name"
                    tick={{ fill: '#58493E', fontSize: 13 }}
                    axisLine={{ stroke: '#967F63' }}
                    tickLine={false}
                  />
                  <YAxis
                    domain={[880, 1010]}
                    tick={{ fill: '#846F57', fontSize: 12, fontFamily: 'IBM Plex Mono' }}
                    axisLine={false}
                    tickLine={false}
                    unit=" m"
                  />
                  <Tooltip
                    cursor={{ fill: '#D5C8B8', fillOpacity: 0.35 }}
                    content={({ active, payload }) => {
                      if (!active || !payload?.length) return null;
                      const item = payload[0];
                      return (
                        <div className="rounded-md bg-[#58493E] px-3.5 py-2.5 text-xs text-[#FFFFFF] shadow-lg">
                          <div className="text-[#D5C8B8]">{item.payload.name}</div>
                          <div className="mt-1 font-tabular text-sm font-semibold">
                            {formatUzNumber(Number(item.value))} ming turist
                          </div>
                        </div>
                      );
                    }}
                  />
                  <Bar dataKey="value" radius={[4, 4, 0, 0]} maxBarSize={110}>
                    {DOMESTIC_BAR_DATA.map((entry, idx) => (
                      <Cell key={idx} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-4 border-t border-[#58493E]/15 pt-5">
              <div>
                <div className="text-xs text-[#846F57]">Reja</div>
                <div className="mt-1 font-tabular text-lg font-semibold text-[#58493E]">
                  971 ming
                </div>
              </div>
              <div>
                <div className="text-xs text-[#846F57]">Amalda</div>
                <div className="mt-1 font-tabular text-lg font-semibold text-[#283D59]">
                  986 ming
                </div>
              </div>
              <div>
                <div className="text-xs text-[#846F57]">Farq</div>
                <div className="mt-1 font-tabular text-lg font-semibold text-[#967F63]">
                  +15 ming
                </div>
              </div>
            </div>
          </div>

          {/* Right: Animated Radial Indicators + 2025 Archival Accuracy Statement */}
          <div className="flex flex-col justify-between gap-6 lg:col-span-6">
            <div className="grid grid-cols-1 gap-8 rounded-lg border border-[#58493E]/14 bg-[#FFFFFF] p-6 sm:grid-cols-2 sm:p-8">
              <RadialGauge
                percentage={100}
                displayText="101,5%"
                label="Reja bajarilishi"
                sublabel="2024-yil yakuniy ko‘rsatkich"
                accentColor="#283D59"
              />
              <RadialGauge
                percentage={46.4}
                displayText="46,4%"
                label="Umumiy oqimdagi ulushi"
                sublabel="2024 jami: 2 122,9 ming turist"
                accentColor="#967F63"
              />
            </div>

            <div className="rounded-lg border border-[#58493E]/15 bg-[#D5C8B8]/45 p-6">
              <div className="flex items-baseline justify-between gap-4">
                <h4 className="font-sans text-sm font-semibold text-[#58493E]">
                  2025-yil yanvar–avgust bo‘yicha ma’lumotlar holati
                </h4>
                <span className="font-tabular text-xs text-[#283D59] whitespace-nowrap">
                  PDF, 8-bet
                </span>
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-[#58493E]/90">
                {DOMESTIC_TOURISM_2024.data2025Note}
              </p>
              <p className="mt-3 text-xs font-medium text-[#58493E]">
                {DOMESTIC_TOURISM_2024.sourceNote}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
