// Kira artış üst sınırı (TBK m.344): TÜFE'nin 12 aylık ortalamalara göre değişimi.
// TÜİK her ayın 3'ünde bir önceki ayın verisini açıklar; o oran açıklandığı ayda
// yenilenen sözleşmelere uygulanır. HER AY GÜNCELLENMELİ.
export const KIRA_ORANI = {
  ay: 'Kasım 2026',          // Bu oranın geçerli olduğu yenileme ayı
  oran: 31.23,               // % — Ekim 2026 TÜFE 12 aylık ortalama değişimi
  veriAyi: 'Ekim 2026',      // TÜİK verisinin ait olduğu ay
  aciklanma: '3 Kasım 2026', // TÜİK açıklama tarihi
  sonraki: '3 Aralık 2026',  // Bir sonraki oranın açıklanacağı tarih
};
