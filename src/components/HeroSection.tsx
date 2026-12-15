import { useEffect, useState } from 'react';
import { ArrowDownRight, ChevronLeft, ChevronRight, Download } from 'lucide-react';
import { HERO_KPIS, HERO_QUICK_METRICS, HERO_SLIDES } from '../data/khorezmData';
import { AnimatedCounter } from './AnimatedCounter';

interface HeroSectionProps {
  onOpenExport: () => void;
}

export function HeroSection({ onOpenExport }: HeroSectionProps) {
  const [slideIndex, setSlideIndex] = useState(0);
  const [parallaxY, setParallaxY] = useState(0);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || paused) return;

    const timer = window.setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [paused]);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let rafId = 0;
    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        setParallaxY(Math.min(120, window.scrollY * 0.25));
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const currentSlide = HERO_SLIDES[slideIndex];

  const handlePrev = () => {
    setPaused(true);
    setSlideIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const handleNext = () => {
    setPaused(true);
    setSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="hero"
      className="relative flex min-h-[92vh] flex-col justify-between overflow-hidden bg-[#967F63] text-[#FFFFFF]"
    >
      {/* Full-bleed regional photography slideshow with gentle parallax */}
      <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
        {HERO_SLIDES.map((slide, idx) => {
          const active = idx === slideIndex;
          const failed = failedImages[slide.id];
          return (
            <div
              key={slide.id}
              className={`absolute inset-0 transition-opacity duration-700 ease-out ${
                active ? 'opacity-100' : 'opacity-0'
              }`}
            >
              {!failed ? (
                <img
                  src={slide.image}
                  alt={slide.title}
                  referrerPolicy="no-referrer"
                  onError={() => setFailedImages((prev) => ({ ...prev, [slide.id]: true }))}
                  style={{ transform: `translate3d(0, ${parallaxY}px, 0) scale(1.06)` }}
                  className="h-full w-full object-cover will-change-transform"
                />
              ) : (
                <div className="h-full w-full bg-gradient-to-br from-[#58493E] via-[#846F57] to-[#967F63]" />
              )}
            </div>
          );
        })}

        {/* Warm Taupe (#967F63) + Deep Coffee (#58493E) overlay guaranteeing WCAG AA contrast */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#58493E]/92 via-[#967F63]/68 to-[#58493E]/55" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#58493E] via-[#846F57]/30 to-[#283D59]/45" />
      </div>

      {/* Main Hero Canvas */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1320px] flex-1 flex-col justify-end px-4 pt-28 pb-10 sm:px-6 lg:px-8 lg:pt-32 lg:pb-12">
        <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Statement */}
          <div className="lg:col-span-6">
            <p className="text-xs sm:text-sm font-medium tracking-wide text-[#D5C8B8]">
              Xorazm viloyati · Rasmiy turizm tahlili · 2023–2026
            </p>
            <h1 className="mt-4 font-display text-4xl font-semibold leading-[1.08] tracking-tight text-[#FFFFFF] sm:text-5xl lg:text-[3.5rem]">
              Xorazm turizmi: tarixiy meros va izchil o‘sish dinamikasi
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#F2ECE4] sm:text-lg">
              Sayyohlar oqimi, 2026-yil joylashtirish fondi, PQ-394 maqsadli ko‘rsatkichlari,
              yulduzli reyestr va Mercure Khiva (Accor) bo‘yicha rasmiy tahliliy portal.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => scrollToSection('oqim')}
                className="inline-flex items-center gap-2 rounded-md bg-[#283D59] px-6 py-3 text-sm font-semibold text-[#FFFFFF] transition-colors duration-150 hover:bg-[#1E2F46] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D5C8B8]"
              >
                <span>Ko‘rsatkichlarni ko‘rish</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={onOpenExport}
                className="inline-flex items-center gap-2 rounded-md border border-[#D5C8B8]/50 bg-[#58493E]/55 px-6 py-3 text-sm font-medium text-[#FFFFFF] backdrop-blur-sm transition-colors duration-150 hover:border-[#FFFFFF] hover:bg-[#846F57]/75 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D5C8B8]"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>PDF / CSV eksport</span>
              </button>
            </div>

            {/* Slideshow caption + manual prev/next controls */}
            <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[#D5C8B8]/25 pt-5 no-print">
              <div className="min-w-0">
                <p className="text-xs text-[#FFFFFF]">
                  {currentSlide.title} · {currentSlide.location}
                </p>
                <p className="mt-1 text-xs text-[#D5C8B8] line-clamp-1">{currentSlide.caption}</p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <span className="font-tabular text-xs text-[#D5C8B8] mr-1">
                  0{slideIndex + 1} / 0{HERO_SLIDES.length}
                </span>
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Oldingi fotosurat"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#D5C8B8]/35 bg-[#58493E]/60 text-[#FFFFFF] transition-colors hover:border-[#FFFFFF] hover:bg-[#846F57] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D5C8B8]"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Keyingi fotosurat"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#D5C8B8]/35 bg-[#58493E]/60 text-[#FFFFFF] transition-colors hover:border-[#FFFFFF] hover:bg-[#846F57] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D5C8B8]"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Right / Lower 4 Glassmorphism Interactive KPI Cards */}
          <div className="lg:col-span-6">
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              {HERO_KPIS.map((kpi) => (
                <button
                  key={kpi.id}
                  type="button"
                  onClick={() => scrollToSection(kpi.targetSection)}
                  className="group flex flex-col justify-between rounded-lg border border-[#D5C8B8]/28 bg-[#58493E]/68 p-5 text-left backdrop-blur-md transition-all duration-200 hover:border-[#D5C8B8] hover:bg-[#846F57]/82 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D5C8B8]"
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className="text-xs font-medium leading-snug text-[#D5C8B8]">
                      {kpi.label}
                    </span>
                    <ArrowDownRight
                      className="h-4 w-4 shrink-0 text-[#D5C8B8] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5 group-hover:text-[#FFFFFF]"
                      aria-hidden="true"
                    />
                  </div>
                  <div className="mt-4">
                    <div className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#FFFFFF]">
                      <AnimatedCounter
                        value={kpi.value}
                        decimals={kpi.decimals}
                        suffix={kpi.suffix}
                      />
                    </div>
                    <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs">
                      <span className="font-tabular font-medium text-[#D5C8B8]">{kpi.delta}</span>
                      <span className="text-[#D5C8B8]/60" aria-hidden="true">
                        ·
                      </span>
                      <span className="text-[#FFFFFF]/85">{kpi.meta}</span>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Compact Strip: 6 Quick Indicators */}
      <div className="relative z-10 border-t border-[#D5C8B8]/25 bg-[#58493E]/92 backdrop-blur-md">
        <div className="mx-auto grid max-w-[1320px] grid-cols-2 divide-y divide-[#D5C8B8]/15 sm:grid-cols-3 lg:grid-cols-6 lg:divide-y-0 lg:divide-x">
          {HERO_QUICK_METRICS.map((item) => (
            <div key={item.label} className="px-4 py-4 sm:px-5">
              <div className="font-tabular text-base sm:text-lg font-semibold text-[#FFFFFF]">
                {item.value}
              </div>
              <div className="mt-0.5 text-xs text-[#D5C8B8]">{item.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
