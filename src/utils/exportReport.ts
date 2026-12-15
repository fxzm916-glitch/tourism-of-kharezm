import {
  ACCOMMODATION_DATA,
  ACCOMMODATION_TOTALS,
  DOMESTIC_TOURISM_2024,
  FOREIGN_FLOW_8M,
  FOREIGN_FLOW_ANNUAL,
  HALAL_HOTELS_DATA,
  HOTEL_CAPACITY_BUCKETS,
  MERCURE_KHIVA_PROFILE,
  OFFICIAL_STAR_HOTELS_2026,
  SERVICE_PROVIDERS_DATA,
  STAR_RATINGS_DATA,
  TARGETS_2026_PQ394,
} from '../data/khorezmData';

function escapeCsvCell(value: string | number | null): string {
  if (value === null || value === undefined) return '"Jadvalda ko‘rsatilmagan"';
  const str = String(value);
  if (str.includes(',') || str.includes('"') || str.includes('\n')) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

export function downloadKhorezmCsv(scope: 'full' | 'infrastructure' | 'flow' = 'full'): void {
  const rows: (string | number | null)[][] = [];

  rows.push(['Tourism of Khorezm — Rasmiy tahliliy ma’lumotlar (2023–2026)']);
  rows.push([]);

  if (scope === 'full' || scope === 'flow') {
    rows.push(['1. XORIJIY TURISTLAR OQIMI']);
    rows.push(['Davr', 'Turistlar soni (ming)', 'O‘sish indeksi (%)', 'Izoh']);
    FOREIGN_FLOW_ANNUAL.forEach((item) => {
      rows.push([item.period, item.tourists, item.growthIndex, item.note]);
    });
    FOREIGN_FLOW_8M.forEach((item) => {
      rows.push([item.period, item.tourists, item.growthIndex, item.note]);
    });
    rows.push([]);

    rows.push(['2. ICHKI TURIZM (2024-YIL YAKUNI)']);
    rows.push(['Ko‘rsatkich', 'Reja (ming)', 'Amalda (ming)', 'Bajarilishi (%)']);
    rows.push([
      'Ichki turistlar (2024)',
      DOMESTIC_TOURISM_2024.plan,
      DOMESTIC_TOURISM_2024.actual,
      DOMESTIC_TOURISM_2024.fulfillmentPct,
    ]);
    rows.push([
      'Ichki turistlar (2025 yan–avg)',
      null,
      null,
      'Matn nusxasida raqamlar to‘liq ko‘rinmagan (taxmin kiritilmagan)',
    ]);
    rows.push([]);

    rows.push(['3. 2026-YIL MAQSADLI KO‘RSATKICHLARI (PQ-394, REJA — AMALDA EMAS)']);
    rows.push(['Ko‘rsatkich', '2026-yil rejasi', 'Toifa']);
    TARGETS_2026_PQ394.forEach((t) => {
      rows.push([t.label, t.valueDisplay, t.category]);
    });
    rows.push([]);
  }

  if (scope === 'full' || scope === 'infrastructure') {
    rows.push(['4. JOYLASHTIRISH VOSITALARI (2024 YAKUNI / 2025 1-SENTABR / 2026 1-YANVAR)']);
    rows.push([
      'Joylashtirish vositasi',
      'Obyekt (2024)',
      'Xona (2024)',
      'O‘rin (2024)',
      'Obyekt (2025)',
      'Xona (2025)',
      'O‘rin (2025)',
      'Obyekt (2026)',
      'Xona (2026)',
      'O‘rin (2026)',
      '2026 obyekt ulushi (%)',
    ]);
    ACCOMMODATION_DATA.forEach((cat) => {
      rows.push([
        cat.name,
        cat.objects2024,
        cat.rooms2024,
        cat.beds2024,
        cat.objects2025,
        cat.rooms2025,
        cat.beds2025,
        cat.objects2026,
        cat.rooms2026,
        cat.beds2026,
        cat.share2026ObjectsPct,
      ]);
    });
    rows.push([
      'JAMI',
      ACCOMMODATION_TOTALS.objects2024,
      ACCOMMODATION_TOTALS.rooms2024,
      ACCOMMODATION_TOTALS.beds2024,
      ACCOMMODATION_TOTALS.objects2025,
      ACCOMMODATION_TOTALS.rooms2025,
      ACCOMMODATION_TOTALS.beds2025,
      ACCOMMODATION_TOTALS.objects2026,
      ACCOMMODATION_TOTALS.rooms2026,
      ACCOMMODATION_TOTALS.beds2026,
      100,
    ]);
    rows.push([]);
  }

  if (scope === 'full') {
    rows.push(['5. MEHMONXONALAR XONALAR SIG‘IMI BO‘YICHA TAQSIMOT (2024–2025)']);
    rows.push(['Xonalar toifasi', '2024-yil', '2025-yil 1-sentabr', 'O‘zgarish']);
    HOTEL_CAPACITY_BUCKETS.forEach((b) => {
      rows.push([b.bracket, b.count2024, b.count2025, b.delta]);
    });
    rows.push([]);

    rows.push(['6. YULDUZLI TOIFALAR STATISTIKASI (2024–2025)']);
    rows.push(['Toifa', '2024-yil', '2025-yil 1-sentabr', 'Eslatma']);
    STAR_RATINGS_DATA.forEach((s) => {
      rows.push([s.label, s.count2024, s.count2025, s.note]);
    });
    rows.push([]);

    rows.push(['7. 2026-YIL DAVLAT REYESTRIDAGI YULDUZLI MEHMONXONALAR (tourquality.uz)']);
    rows.push(['№', 'Mehmonxona', 'Joylashuvi', 'Yulduz darajasi', 'Xonalar soni']);
    OFFICIAL_STAR_HOTELS_2026.forEach((h) => {
      rows.push([h.rank, h.name, h.city, `${h.stars} yulduz`, h.rooms]);
    });
    rows.push([]);

    rows.push(['8. XALQARO FRANCHAYZING — MERCURE KHIVA (ACCOR, 2026-YIL 25-AVGUST)']);
    rows.push(['Ko‘rsatkich', 'Ma’lumot']);
    rows.push(['Brend / Bosh kompaniya', `${MERCURE_KHIVA_PROFILE.brand} / ${MERCURE_KHIVA_PROFILE.parentCompany}`]);
    rows.push(['Toifasi', `${MERCURE_KHIVA_PROFILE.stars} yulduz`]);
    rows.push(['Manzil', MERCURE_KHIVA_PROFILE.address]);
    MERCURE_KHIVA_PROFILE.keyStats.forEach((st) => {
      rows.push([st.label, st.value]);
    });
    rows.push(['Qulayliklar', MERCURE_KHIVA_PROFILE.amenities.join('; ')]);
    rows.push([]);

    rows.push(['9. HALAL TAOMLARI QAYD ETILGAN MEHMONXONALAR']);
    rows.push(['№', 'Mehmonxona', 'Joylashuvi', 'Halal bo‘yicha ma’lumot']);
    HALAL_HOTELS_DATA.forEach((h) => {
      rows.push([h.rank, h.name, h.city, h.halalNote]);
    });
    rows.push([]);

    rows.push(['10. TURISTLARGA XIZMAT KO‘RSATUVCHI SUBYEKTLAR']);
    rows.push(['Tashkilot turi', '2024-yil', '2025-yil 1-sentabr', 'O‘zgarish']);
    SERVICE_PROVIDERS_DATA.forEach((sp) => {
      rows.push([sp.name, sp.count2024, sp.count2025, `+${sp.delta}`]);
    });
    rows.push(['JAMI', 369, 398, '+29']);
  }

  const csvContent =
    '\uFEFF' + rows.map((row) => row.map(escapeCsvCell).join(',')).join('\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  const fileMap = {
    full: 'tourism-of-khorezm-2023-2026-hisobot.csv',
    infrastructure: 'xorazm-joylashtirish-infratuzilmasi-2024-2026.csv',
    flow: 'xorazm-turistik-oqim-va-2026-rejasi.csv',
  };
  link.href = url;
  link.download = fileMap[scope];
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function triggerPdfPrintReport(): void {
  window.print();
}
