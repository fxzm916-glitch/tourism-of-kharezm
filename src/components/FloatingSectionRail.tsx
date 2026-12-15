import { SECTION_ANCHORS } from '../data/khorezmData';

interface FloatingSectionRailProps {
  activeSection: string;
}

const DARK_SECTIONS = new Set(['hero', 'sigim', 'xulosalar']);

export function FloatingSectionRail({ activeSection }: FloatingSectionRailProps) {
  const isDark = DARK_SECTIONS.has(activeSection);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <aside
      aria-label="Bo‘limlar shkalasi"
      className="fixed right-5 top-1/2 z-40 hidden -translate-y-1/2 xl:flex flex-col items-end gap-2 no-print"
    >
      <div
        className={`flex flex-col items-end gap-1.5 rounded-lg border px-2.5 py-3 backdrop-blur-md transition-colors duration-200 ${
          isDark
            ? 'border-[#D5C8B8]/25 bg-[#58493E]/78 text-[#FFFFFF]'
            : 'border-[#58493E]/18 bg-[#FFFFFF]/90 text-[#58493E]'
        }`}
      >
        {SECTION_ANCHORS.map((sec) => {
          const active = activeSection === sec.id;
          return (
            <button
              key={sec.id}
              type="button"
              onClick={() => scrollTo(sec.id)}
              aria-current={active ? 'true' : undefined}
              title={`${sec.index} · ${sec.label}`}
              className="group flex items-center gap-2.5 py-1 text-right cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#283D59]"
            >
              <span
                className={`text-[11px] font-medium tracking-tight transition-opacity duration-150 whitespace-nowrap ${
                  active
                    ? isDark
                      ? 'opacity-100 text-[#FFFFFF]'
                      : 'opacity-100 text-[#283D59]'
                    : isDark
                      ? 'opacity-0 group-hover:opacity-95 text-[#D5C8B8]'
                      : 'opacity-0 group-hover:opacity-95 text-[#846F57]'
                }`}
              >
                {sec.shortLabel}
              </span>
              <span
                className={`font-tabular text-[10px] transition-colors ${
                  active
                    ? isDark
                      ? 'text-[#D5C8B8] font-semibold'
                      : 'text-[#283D59] font-semibold'
                    : isDark
                      ? 'text-[#D5C8B8]/65 group-hover:text-[#FFFFFF]'
                      : 'text-[#846F57]/75 group-hover:text-[#58493E]'
                }`}
              >
                {sec.index}
              </span>
              <span
                aria-hidden="true"
                className={`block h-[2px] transition-all duration-200 ${
                  active
                    ? isDark
                      ? 'w-5 bg-[#D5C8B8]'
                      : 'w-5 bg-[#283D59]'
                    : isDark
                      ? 'w-2.5 bg-[#FFFFFF]/35 group-hover:w-4 group-hover:bg-[#D5C8B8]'
                      : 'w-2.5 bg-[#967F63]/40 group-hover:w-4 group-hover:bg-[#58493E]'
                }`}
              />
            </button>
          );
        })}
      </div>
    </aside>
  );
}
