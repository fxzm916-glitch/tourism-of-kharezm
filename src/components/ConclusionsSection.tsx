import { Download, FileSpreadsheet, Printer } from 'lucide-react';
import { ANALYTICAL_THESES, IMAGES, OFFICIAL_SOURCES } from '../data/khorezmData';
import { downloadKhorezmCsv, triggerPdfPrintReport } from '../utils/exportReport';
import { SectionBackdrop } from './SectionBackdrop';

interface ConclusionsSectionProps {
  onOpenExport: () => void;
}

export function ConclusionsSection({ onOpenExport }: ConclusionsSectionProps) {
  return (
    <section
      id="xulosalar"
      className="relative overflow-hidden bg-[#58493E] pt-20 pb-12 text-[#FFFFFF] lg:pt-28 lg:pb-16"
    >
      <SectionBackdrop
        imageSrc={IMAGES.ichanQala}
        alt="Xiva Ichan-Qal’a tungi qiyofasi"
        tone="sapphire"
      />

      <div className="relative z-10 mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#D5C8B8]/22 pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-tabular text-xs font-medium tracking-wide text-[#D5C8B8]">
              08 · Tahliliy xulosalar, rasmiy manbalar va hisobot
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#FFFFFF] sm:text-4xl">
              Asosiy xulosalar va ma’lumotlarni eksport qilish
            </h2>
          </div>

          <div className="flex flex-wrap gap-3 no-print">
            <button
              type="button"
              onClick={triggerPdfPrintReport}
              className="inline-flex items-center gap-2 rounded-md bg-[#283D59] px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#1E2F46] whitespace-nowrap cursor-pointer"
            >
              <Printer className="h-4 w-4" aria-hidden="true" />
              <span>PDF hisobot (chop etish)</span>
            </button>
            <button
              type="button"
              onClick={() => downloadKhorezmCsv('full')}
              className="inline-flex items-center gap-2 rounded-md border border-[#D5C8B8]/40 bg-[#846F57]/60 px-5 py-2.5 text-xs sm:text-sm font-medium text-[#FFFFFF] transition-colors hover:border-[#FFFFFF] hover:bg-[#967F63] whitespace-nowrap cursor-pointer"
            >
              <FileSpreadsheet className="h-4 w-4" aria-hidden="true" />
              <span>To‘liq CSV yuklash</span>
            </button>
          </div>
        </div>

        {/* Numbered Analytical Theses + Sources & Export Panel */}
        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left: Numbered Editorial Theses */}
          <div className="lg:col-span-7">
            <div className="divide-y divide-[#D5C8B8]/20 border-y border-[#D5C8B8]/20">
              {ANALYTICAL_THESES.map((thesis) => (
                <article
                  key={thesis.number}
                  className="grid grid-cols-1 gap-3 py-6 sm:grid-cols-12 sm:gap-6"
                >
                  <div className="font-tabular text-2xl font-semibold text-[#D5C8B8] sm:col-span-2">
                    {thesis.number}
                  </div>
                  <div className="sm:col-span-10">
                    <h3 className="font-display text-xl font-medium text-[#FFFFFF]">
                      {thesis.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#F2ECE4]">{thesis.body}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Right: Official Sources & Dedicated Export Box */}
          <div className="flex flex-col justify-between gap-8 lg:col-span-5">
            <div className="rounded-lg border border-[#D5C8B8]/22 bg-[#846F57]/45 p-6 sm:p-7">
              <h3 className="font-sans text-base font-semibold text-[#FFFFFF]">
                Rasmiy manbalar va metodologiya
              </h3>
              <div className="mt-5 divide-y divide-[#D5C8B8]/18">
                {OFFICIAL_SOURCES.map((src) => (
                  <div key={src.title} className="py-4 first:pt-0 last:pb-0">
                    <div className="font-tabular text-[11px] text-[#D5C8B8]">{src.period}</div>
                    <div className="mt-1 text-sm font-medium text-[#FFFFFF]">{src.title}</div>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#F2ECE4]">{src.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-lg border border-[#D5C8B8]/25 bg-[#283D59] p-6 sm:p-7 no-print">
              <h3 className="font-display text-xl font-semibold text-[#FFFFFF]">
                Hisobot eksport markazi
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#D5C8B8]">
                Barcha raqamlar 100% o‘zbek tilidagi rasmiy nomlanish, UTF-8 kodlash va chop etishga
                mos formatda tayyorlangan.
              </p>
              <button
                type="button"
                onClick={onOpenExport}
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#FFFFFF] px-4 py-2.5 text-xs font-semibold text-[#58493E] transition-colors hover:bg-[#D5C8B8] cursor-pointer"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Yuklab olish parametrlarini ochish</span>
              </button>
            </div>
          </div>
        </div>

        {/* Quiet Editorial Footer */}
        <footer className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-[#D5C8B8]/20 pt-8 text-xs text-[#D5C8B8] sm:flex-row sm:items-center">
          <div>
            <span className="font-display text-sm font-semibold text-[#FFFFFF]">
              Tourism of Khorezm
            </span>
            <span className="mx-2" aria-hidden="true">
              ·
            </span>
            <span>Xorazm viloyati turizm tahliliy portali (2023–2026)</span>
          </div>
          <div className="font-tabular">
            Yangilangan ma’lumotlar: 2026-yil 1-yanvar / 25-avgust (PQ-394 · tourquality.uz)
          </div>
        </footer>
      </div>
    </section>
  );
}
