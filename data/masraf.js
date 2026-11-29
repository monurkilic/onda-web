// Satış masrafı hesaplayıcısı için yıllık sabitler. Her Ocak'ta güncellenmeli.
export const MASRAF_2026 = {
  yil: 2026,
  tapuHarci: 2, // % — alıcı ve satıcı için ayrı ayrı (toplam %4)
  komisyonTavan: 2, // % — taraf başına (toplam %4, KDV hariç; Taşınmaz Ticareti Hakkında Yönetmelik m.20)
  kdv: 20, // %
  donerSermaye: 6681, // ₺ — yaklaşık; il ve ilçeye göre değişir
  daiIstisna: 150000, // ₺ — 2026 değer artış kazancı istisnası (GVGT Seri No: 332)
  // 2026 ücret dışı gelirler gelir vergisi tarifesi
  dilimler: [
    { ust: 190000, oran: 15 },
    { ust: 400000, oran: 20 },
    { ust: 1000000, oran: 27 },
    { ust: 5300000, oran: 35 },
    { ust: Infinity, oran: 40 },
  ],
};

export function gelirVergisi(matrah, dilimler = MASRAF_2026.dilimler) {
  let vergi = 0;
  let alt = 0;
  for (const d of dilimler) {
    if (matrah <= alt) break;
    vergi += (Math.min(matrah, d.ust) - alt) * (d.oran / 100);
    alt = d.ust;
  }
  return vergi;
}
