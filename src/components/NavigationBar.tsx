import { useEffect, useState } from 'react';
import { Download, Menu, X } from 'lucide-react';

interface NavigationBarProps {
  activeSection: string;
  onOpenExport: () => void;
}

const NAV_LINKS = [
  { id: 'oqim', label: 'Oqim' },
  { id: 'infratuzilma', label: 'Infratuzilma' },
  { id: 'sigim', label: 'Sig‘im' },
  { id: 'reyestrlar', label: 'Subyektlar' },
  { id: 'manzillar', label: 'Manzillar' },
];

export function NavigationBar({ activeSection, onOpenExport }: NavigationBarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const updateScroll = () => {
      const scrollY = window.scrollY;
      setScrolled(scrollY > 48);

      const docHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollY / docHeight) * 100)) : 0;
      setScrollProgress(pct);
    };

    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    window.addEventListener('resize', updateScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateScroll);
      window.removeEventListener('resize', updateScroll);
    };
  }, []);

  const handleNavClick = (id: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-200 no-print ${
        scrolled
          ? 'bg-[#283D59]/96 text-[#FFFFFF] backdrop-blur-md border-b border-[#D5C8B8]/20'
          : 'bg-[#283D59]/82 text-[#FFFFFF] backdrop-blur-sm border-b border-[#FFFFFF]/12'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1320px] items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('hero');
          }}
          className="font-display text-lg sm:text-xl font-semibold tracking-tight text-[#FFFFFF] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D5C8B8]"
        >
          Tourism of Khorezm
        </a>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav
          aria-label="Asosiy navigatsiya"
          className="hidden md:flex items-center gap-7 text-sm font-medium"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.id);
                }}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D5C8B8] ${
                  isActive
                    ? 'text-[#FFFFFF]'
                    : 'text-[#D5C8B8] hover:text-[#FFFFFF]'
                }`}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-0.5 h-[1.5px] transition-transform duration-200 origin-left ${
                    isActive ? 'scale-x-100 bg-[#D5C8B8]' : 'scale-x-0 bg-[#FFFFFF]'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary CTA button + mobile menu trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenExport}
            className="inline-flex items-center gap-2 rounded-md bg-[#967F63] px-4 py-2 text-xs sm:text-sm font-medium text-[#FFFFFF] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#846F57] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D5C8B8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#283D59]"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Hisobotni yuklash</span>
          </button>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Menyuni yopish' : 'Menyuni ochish'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex md:hidden h-10 w-10 items-center justify-center rounded-md text-[#FFFFFF] transition-colors hover:bg-[#FFFFFF]/12"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#D5C8B8]/20 bg-[#283D59] text-[#FFFFFF] px-4 py-3">
          <nav className="flex flex-col gap-1" aria-label="Mobil navigatsiya">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.id);
                }}
                className={`rounded-md px-3 py-2.5 text-sm font-medium transition-colors ${
                  activeSection === link.id
                    ? 'bg-[#967F63] text-[#FFFFFF]'
                    : 'text-[#D5C8B8] hover:bg-[#FFFFFF]/10 hover:text-[#FFFFFF]'
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      )}

      {/* Warm Taupe/Beige reading progress hairline */}
      <div aria-hidden="true" className="h-[2.5px] w-full bg-[#1E2F46]">
        <div
          className="h-full bg-[#D5C8B8] transition-[transform] duration-75 origin-left will-change-transform"
          style={{ transform: `scaleX(${scrollProgress / 100})` }}
        />
      </div>
    </header>
  );
}
