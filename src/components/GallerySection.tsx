import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { GALLERY_ITEMS, GalleryItem, IMAGES } from '../data/khorezmData';
import { SectionBackdrop } from './SectionBackdrop';

type GalleryFilter = 'Barchasi' | GalleryItem['category'];

const FILTER_OPTIONS: GalleryFilter[] = [
  'Barchasi',
  'Me’moriy obidalar',
  'Tarixiy majmualar',
  'Madaniy meros',
];

export function GallerySection() {
  const [activeCategory, setActiveCategory] = useState<GalleryFilter>('Barchasi');
  const [lightboxId, setLightboxId] = useState<string | null>(null);
  const [failedImgs, setFailedImgs] = useState<Record<string, boolean>>({});

  const visibleItems =
    activeCategory === 'Barchasi'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  const lightboxIndex = visibleItems.findIndex((i) => i.id === lightboxId);
  const activeItem = lightboxIndex >= 0 ? visibleItems[lightboxIndex] : null;

  useEffect(() => {
    if (!activeItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxId(null);
      else if (e.key === 'ArrowRight') {
        const nextIdx = (lightboxIndex + 1) % visibleItems.length;
        setLightboxId(visibleItems[nextIdx].id);
      } else if (e.key === 'ArrowLeft') {
        const prevIdx = (lightboxIndex - 1 + visibleItems.length) % visibleItems.length;
        setLightboxId(visibleItems[prevIdx].id);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeItem, lightboxIndex, visibleItems]);

  const getSpreadSpan = (idx: number, total: number): string => {
    if (total <= 2) return 'md:col-span-6 aspect-[16/10]';
    if (idx === 0) return 'md:col-span-7 aspect-[16/10]';
    if (idx === 1) return 'md:col-span-5 aspect-[4/3] md:aspect-auto md:h-full';
    if (idx === 2) return 'md:col-span-4 aspect-[4/3]';
    if (idx === 3) return 'md:col-span-4 aspect-[4/3]';
    if (idx === 4) return 'md:col-span-4 aspect-[4/3]';
    return 'md:col-span-12 aspect-[21/9]';
  };

  return (
    <section id="manzillar" className="relative overflow-hidden bg-[#D5C8B8] py-20 lg:py-28">
      <SectionBackdrop
        imageSrc={IMAGES.kaltaMinor}
        alt="Xiva me’moriy obidalari foni"
        tone="mist"
      />

      <div className="relative z-10 mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-[#58493E]/20 pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-tabular text-xs font-medium tracking-wide text-[#58493E]">
              07 · Turistik manzillar galereyasi
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#58493E] sm:text-4xl">
              Xorazmning me’moriy durdonalari va tarixiy manzillari
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Manzillar toifasi"
            className="flex flex-wrap items-center gap-1 rounded-md border border-[#58493E]/18 bg-[#FFFFFF] p-1"
          >
            {FILTER_OPTIONS.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={activeCategory === cat}
                onClick={() => {
                  setActiveCategory(cat);
                  setLightboxId(null);
                }}
                className={`rounded px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  activeCategory === cat
                    ? 'bg-[#283D59] text-[#FFFFFF]'
                    : 'text-[#846F57] hover:text-[#58493E]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Asymmetric Magazine-Spread Photo Grid */}
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-12">
          {visibleItems.map((item, idx) => {
            const failed = failedImgs[item.id];
            return (
              <figure
                key={item.id}
                className={`group relative overflow-hidden rounded-lg border border-[#58493E]/20 bg-[#58493E] ${getSpreadSpan(
                  idx,
                  visibleItems.length
                )}`}
              >
                <button
                  type="button"
                  onClick={() => setLightboxId(item.id)}
                  aria-label={`${item.title} suratini kattalashtirib ko‘rish`}
                  className="relative block h-full w-full text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#283D59]"
                >
                  {!failed ? (
                    <img
                      src={item.image}
                      alt={item.title}
                      referrerPolicy="no-referrer"
                      onError={() => setFailedImgs((prev) => ({ ...prev, [item.id]: true }))}
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#58493E] to-[#967F63] p-6 text-center text-sm text-[#FFFFFF]">
                      {item.title}
                    </div>
                  )}

                  {/* Measured warm coffee contrast scrim */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#58493E]/92 via-[#58493E]/28 to-transparent" />

                  {/* Expand icon affordance */}
                  <div className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#D5C8B8]/40 bg-[#58493E]/65 text-[#FFFFFF] opacity-85 backdrop-blur-sm transition-opacity group-hover:opacity-100">
                    <Maximize2 className="h-4 w-4" aria-hidden="true" />
                  </div>

                  {/* Clean editorial caption */}
                  <figcaption className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                    <div className="text-xs text-[#D5C8B8]">
                      {item.category} · {item.period} · {item.location}
                    </div>
                    <div className="mt-1 font-display text-xl font-semibold text-[#FFFFFF] sm:text-2xl">
                      {item.title}
                    </div>
                    <p className="mt-1.5 line-clamp-2 max-w-2xl text-xs leading-relaxed text-[#F2ECE4]">
                      {item.description}
                    </p>
                  </figcaption>
                </button>
              </figure>
            );
          })}
        </div>
      </div>

      {/* Full-Screen Interactive Lightbox Modal */}
      {activeItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#58493E]/94 p-4 backdrop-blur-md sm:p-8 no-print"
          onClick={() => setLightboxId(null)}
        >
          <div
            className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-lg border border-[#D5C8B8]/25 bg-[#58493E] text-[#FFFFFF] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Bar */}
            <div className="flex items-center justify-between border-b border-[#D5C8B8]/20 px-5 py-3.5">
              <div className="text-xs text-[#D5C8B8]">
                <span className="font-tabular text-[#FFFFFF]">
                  0{lightboxIndex + 1} / 0{visibleItems.length}
                </span>
                <span className="mx-2" aria-hidden="true">
                  ·
                </span>
                <span>{activeItem.category}</span>
                <span className="mx-2" aria-hidden="true">
                  ·
                </span>
                <span>{activeItem.location}</span>
              </div>

              <button
                type="button"
                onClick={() => setLightboxId(null)}
                aria-label="Yopish"
                className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#D5C8B8]/30 text-[#FFFFFF] transition-colors hover:bg-[#846F57] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Image Stage */}
            <div className="relative flex flex-1 items-center justify-center overflow-hidden bg-[#3E332B]">
              <img
                src={activeItem.image}
                alt={activeItem.title}
                referrerPolicy="no-referrer"
                className="max-h-[60vh] w-full object-contain"
              />

              {visibleItems.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="Oldingi surat"
                    onClick={() => {
                      const prevIdx =
                        (lightboxIndex - 1 + visibleItems.length) % visibleItems.length;
                      setLightboxId(visibleItems[prevIdx].id);
                    }}
                    className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-md border border-[#D5C8B8]/35 bg-[#58493E]/80 text-[#FFFFFF] transition-colors hover:bg-[#846F57] cursor-pointer"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Keyingi surat"
                    onClick={() => {
                      const nextIdx = (lightboxIndex + 1) % visibleItems.length;
                      setLightboxId(visibleItems[nextIdx].id);
                    }}
                    className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-md border border-[#D5C8B8]/35 bg-[#58493E]/80 text-[#FFFFFF] transition-colors hover:bg-[#846F57] cursor-pointer"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            {/* Architectural Metadata Footer */}
            <div className="grid grid-cols-1 gap-4 border-t border-[#D5C8B8]/20 p-5 sm:p-6 md:grid-cols-12">
              <div className="md:col-span-8">
                <h3 className="font-display text-2xl font-semibold text-[#FFFFFF]">
                  {activeItem.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#F2ECE4]">
                  {activeItem.description}
                </p>
              </div>
              <div className="border-t border-[#D5C8B8]/20 pt-3 md:col-span-4 md:border-l md:border-t-0 md:pl-5 md:pt-0">
                <div className="text-xs text-[#D5C8B8]">Me’moriy tafsilot</div>
                <p className="mt-1 text-xs leading-relaxed text-[#F2ECE4]">
                  {activeItem.architecturalNote}
                </p>
                <div className="mt-2 font-tabular text-xs text-[#D5C8B8]">
                  Davr: {activeItem.period}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
