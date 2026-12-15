import { useEffect, useState } from 'react';
import { Check, Download, FileSpreadsheet, Printer, X } from 'lucide-react';
import { downloadKhorezmCsv, triggerPdfPrintReport } from '../utils/exportReport';

interface ExportModalProps {
  open: boolean;
  onClose: () => void;
}

export function ExportModal({ open, onClose }: ExportModalProps) {
  const [downloadedId, setDownloadedId] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const handleCsv = (scope: 'full' | 'flow' | 'infrastructure') => {
    downloadKhorezmCsv(scope);
    setDownloadedId(scope);
    window.setTimeout(() => setDownloadedId(null), 2200);
  };

  const handlePdf = () => {
    onClose();
    window.setTimeout(() => {
      triggerPdfPrintReport();
    }, 150);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="export-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#58493E]/78 p-4 backdrop-blur-sm no-print"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-lg border border-[#58493E]/20 bg-[#FFFFFF] text-[#58493E] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between border-b border-[#58493E]/12 p-6">
          <div>
            <p className="font-tabular text-xs text-[#846F57]">Tourism of Khorezm · Eksport</p>
            <h2
              id="export-modal-title"
              className="mt-1 font-display text-2xl font-semibold text-[#58493E]"
            >
              Hisobotni yuklab olish
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Oynani yopish"
            className="inline-flex h-9 w-9 items-center justify-center rounded-md text-[#846F57] transition-colors hover:bg-[#F2ECE4] hover:text-[#58493E] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="space-y-3 p-6">
          <button
            type="button"
            onClick={handlePdf}
            className="flex w-full items-center justify-between gap-4 rounded-lg border border-[#283D59] bg-[#283D59] p-4 text-left text-[#FFFFFF] transition-colors hover:bg-[#1E2F46] cursor-pointer"
          >
            <div className="flex items-start gap-3.5">
              <Printer className="mt-0.5 h-5 w-5 shrink-0 text-[#D5C8B8]" aria-hidden="true" />
              <div>
                <div className="text-sm font-semibold">PDF hisobot (chop etishga mos)</div>
                <div className="mt-0.5 text-xs text-[#D5C8B8]">
                  Barcha grafiklar, jadvallar va xulosalarni A4 chop etish / PDF saqlash ko‘rinishida
                  ochadi.
                </div>
              </div>
            </div>
            <span className="font-tabular text-xs font-medium text-[#D5C8B8] whitespace-nowrap">
              PDF
            </span>
          </button>

          <button
            type="button"
            onClick={() => handleCsv('full')}
            className="flex w-full items-center justify-between gap-4 rounded-lg border border-[#58493E]/16 bg-[#F2ECE4] p-4 text-left transition-colors hover:border-[#283D59] cursor-pointer"
          >
            <div className="flex items-start gap-3.5">
              <FileSpreadsheet className="mt-0.5 h-5 w-5 shrink-0 text-[#967F63]" aria-hidden="true" />
              <div>
                <div className="text-sm font-semibold text-[#58493E]">
                  To‘liq rasmiy ma’lumotlar bazasi (CSV)
                </div>
                <div className="mt-0.5 text-xs text-[#846F57]">
                  2023–2026 oqim, PQ-394 rejasi, 286 obyekt fondi, yulduzli reyestr, Mercure Khiva
                  va halal ro‘yxat (10 ta jadval).
                </div>
              </div>
            </div>
            <span className="inline-flex items-center gap-1 font-tabular text-xs font-semibold text-[#283D59] whitespace-nowrap">
              {downloadedId === 'full' ? (
                <>
                  <Check className="h-3.5 w-3.5" /> Yuklandi
                </>
              ) : (
                <>
                  <Download className="h-3.5 w-3.5" /> CSV
                </>
              )}
            </span>
          </button>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => handleCsv('flow')}
              className="flex items-center justify-between rounded-lg border border-[#58493E]/16 bg-[#FFFFFF] px-4 py-3 text-left text-xs font-medium text-[#58493E] transition-colors hover:bg-[#D5C8B8]/40 cursor-pointer"
            >
              <span>Faqat turistlar oqimi</span>
              <span className="font-tabular text-[#283D59]">
                {downloadedId === 'flow' ? 'Yuklandi' : 'CSV'}
              </span>
            </button>
            <button
              type="button"
              onClick={() => handleCsv('infrastructure')}
              className="flex items-center justify-between rounded-lg border border-[#58493E]/16 bg-[#FFFFFF] px-4 py-3 text-left text-xs font-medium text-[#58493E] transition-colors hover:bg-[#D5C8B8]/40 cursor-pointer"
            >
              <span>Faqat infratuzilma</span>
              <span className="font-tabular text-[#283D59]">
                {downloadedId === 'infrastructure' ? 'Yuklandi' : 'CSV'}
              </span>
            </button>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-[#58493E]/12 px-6 py-4 text-xs text-[#846F57]">
          <span>UTF-8 BOM · 100% o‘zbek tilida</span>
          <button
            type="button"
            onClick={onClose}
            className="font-medium text-[#58493E] hover:text-[#283D59] cursor-pointer"
          >
            Yopish
          </button>
        </div>
      </div>
    </div>
  );
}
