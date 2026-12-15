import { useEffect, useState } from 'react';
import { CapacitySection } from './components/CapacitySection';
import { ConclusionsSection } from './components/ConclusionsSection';
import { DomesticTourismSection } from './components/DomesticTourismSection';
import { ExportModal } from './components/ExportModal';
import { FloatingSectionRail } from './components/FloatingSectionRail';
import { ForeignFlowSection } from './components/ForeignFlowSection';
import { GallerySection } from './components/GallerySection';
import { HeroSection } from './components/HeroSection';
import { InfrastructureSection } from './components/InfrastructureSection';
import { NavigationBar } from './components/NavigationBar';
import { OutlookSection } from './components/OutlookSection';
import { RegistrySection } from './components/RegistrySection';
import { SECTION_ANCHORS } from './data/khorezmData';

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('hero');
  const [exportOpen, setExportOpen] = useState<boolean>(false);

  useEffect(() => {
    const elements = SECTION_ANCHORS.map((s) => document.getElementById(s.id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -45% 0px',
        threshold: [0.05, 0.2, 0.4, 0.6],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#58493E]">
      <NavigationBar
        activeSection={activeSection}
        onOpenExport={() => setExportOpen(true)}
      />

      <FloatingSectionRail activeSection={activeSection} />

      <main>
        <HeroSection onOpenExport={() => setExportOpen(true)} />
        <ForeignFlowSection />
        <DomesticTourismSection />
        <InfrastructureSection />
        <CapacitySection />
        <RegistrySection />
        <OutlookSection />
        <GallerySection />
        <ConclusionsSection onOpenExport={() => setExportOpen(true)} />
      </main>

      <ExportModal open={exportOpen} onClose={() => setExportOpen(false)} />
    </div>
  );
}
