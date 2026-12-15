import { useEffect, useRef, useState } from 'react';

interface SectionBackdropProps {
  imageSrc: string;
  alt: string;
  tone: 'white' | 'alabaster' | 'mist' | 'sapphire';
}

const VEIL_STYLES: Record<SectionBackdropProps['tone'], string> = {
  white: 'bg-gradient-to-b from-[#FFFFFF]/96 via-[#FFFFFF]/92 to-[#FFFFFF]/97',
  alabaster: 'bg-gradient-to-b from-[#F2ECE4]/95 via-[#F2ECE4]/90 to-[#F2ECE4]/96',
  mist: 'bg-gradient-to-b from-[#D5C8B8]/92 via-[#D5C8B8]/86 to-[#D5C8B8]/94',
  sapphire: 'bg-gradient-to-b from-[#58493E]/94 via-[#58493E]/88 to-[#846F57]/92',
};

export function SectionBackdrop({ imageSrc, alt, tone }: SectionBackdropProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [offsetY, setOffsetY] = useState(0);
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let rafId = 0;
    const handleScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        if (!containerRef.current) return;
        const rect = containerRef.current.getBoundingClientRect();
        const viewportH = window.innerHeight || 1;
        const progress = (rect.top + rect.height / 2 - viewportH / 2) / viewportH;
        setOffsetY(Math.max(-32, Math.min(32, progress * 28)));
      });
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none no-print"
    >
      {!imgFailed && (
        <img
          src={imageSrc}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          style={{ transform: `translate3d(0, ${offsetY}px, 0) scale(1.08)` }}
          className={`h-full w-full object-cover will-change-transform ${
            tone === 'sapphire' ? 'opacity-22' : 'opacity-16'
          }`}
        />
      )}
      <div className={`absolute inset-0 ${VEIL_STYLES[tone]}`} />
    </div>
  );
}
