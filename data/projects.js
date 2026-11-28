// KW Borsa ofis projeleri.
// Yeni proje eklemek için bu listeye bir öğe ekleyin ve görselleri
// public/projects/<slug>/ klasörüne koyun.

const projects = [
  {
    slug: 'hazer-yasam',
    title: 'Hazer Yaşam',
    type: 'Kooperatif Arsa Payı',
    location: 'Ankara / Polatlı / Kargalı',
    summary: 'Eskişehir Yolu’na 2 km mesafede, 31,6 dönümlük tek parsel üzerinde 300 m²’lik paylar.',
    description: [
      'Hazer Yaşam, Ankara Polatlı Kargalı’da 31,6 dönümlük tek parsel üzerine kurulu, 105 paylı bir kooperatif arsa projesidir. Her pay 300 m² kullanım ve mülkiyet hakkı sunar.',
      'Arazi, Ankara’nın batı aksında; Eskişehir Yolu’na 2 km, Polatlı merkeze 9 km ve Temelli’ye 12 km mesafededir. Çevresinde faal ve yeni kurulan ticari yapılar ile sanayi tesisleri bulunur.',
      'Proje, kısa vadeli bir beklentiden çok, uygun giriş bütçesiyle orta ve uzun vadede değer kazanmayı hedefleyen bir toprak yatırımı olarak kurgulanmıştır.',
    ],
    facts: [
      { label: 'Toplam Alan', value: '31,6 dönüm' },
      { label: 'Pay Büyüklüğü', value: '300 m²' },
      { label: 'Pay Sayısı', value: '105 (98 satışta)' },
      { label: 'Tapu Niteliği', value: 'Tarla' },
      { label: 'Ada / Parsel', value: '225 / 136' },
      { label: 'Fiyat', value: 'Bilgi için iletişime geçin' },
    ],
    distances: [
      { label: 'Eskişehir Yolu', value: '2 km' },
      { label: 'Polatlı Merkez', value: '9 km' },
      { label: 'Temelli', value: '12 km' },
    ],
    cover: '/projects/hazer-yasam/kapak.jpg',
    gallery: [
      '/projects/hazer-yasam/kapak.jpg',
      '/projects/hazer-yasam/drone.jpg',
      '/projects/hazer-yasam/parsel.jpg',
      '/projects/hazer-yasam/harita.jpg',
    ],
    instagramUrl: 'https://www.instagram.com/reel/Db3aXWeofIR/',
  },
];

export default projects;
