// Kod içinde tutulan ilanlar ve KW Borsa ofis projeleri.
// Yeni proje: `projects` listesine ekleyin, görseller public/projects/<slug>/
// Yeni ilan:  `listings` listesine ekleyin, görseller public/listings/<slug>/
// Galeri öğesi düz yol ('/a.jpg') ya da { src, caption } olabilir.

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

export const listings = [
  {
    slug: 'golbasi-koparan-sur-yasam',
    // Eski Sanity ilanı; bu adrese gelenler yeni sayfaya yönlendirilir.
    legacySanitySlug: 'ankara-goelbasi-koparan-da-gelecegin-yatirimi-kooperatif-hissedi',
    title: 'Gölbaşı Koparan’da 500 m² Kooperatif Hissesi',
    type: 'Kooperatif Arsa Hissesi',
    location: 'Ankara / Gölbaşı / Koparan',
    price: '899.000 TL',
    summary: 'Çevre yolunun yanında, 54 dönümlük arazide 500 m² net hisse · Peşin 899.000 TL',
    description: [
      'S.S. Sur Yaşam Konut Yapı Kooperatifi bünyesinde, Gölbaşı Koparan’da 53.682 m² (yaklaşık 54 dönüm) arazi üzerinde 100 hisselik bir planlama. Her hisse 500 m² net pay sunar.',
      'Arazi çevre yolunun yanında; İncek ve Tulumtaş gibi gelişmekte olan bölgelere komşu ve mevcut imar sınırına yakın konumdadır.',
      'Kooperatif yapısı sayesinde ada-parsel ve teknik detaylar sorgulanabilir. Orta ve uzun vadeli bir toprak yatırımı olarak değerlendirilmelidir.',
    ],
    facts: [
      { label: 'Peşin Fiyat', value: '899.000 TL' },
      { label: 'Hisse Payı', value: '500 m² net' },
      { label: 'Toplam Alan', value: '53.682 m²' },
      { label: 'Hisse Sayısı', value: '100' },
      { label: 'Ada / Parsel', value: '124653 / 14' },
      { label: 'Kooperatif', value: 'S.S. Sur Yaşam Konut Yapı' },
      { label: 'Vadeli Ödeme', value: 'Seçenekler için iletişime geçin' },
    ],
    cover: '/listings/golbasi-koparan/arazi.jpg',
    gallery: [
      { src: '/listings/golbasi-koparan/arazi.jpg', caption: 'Arazi' },
      { src: '/listings/golbasi-koparan/konum.jpg', caption: 'Proje alanı ve çevresi' },
      { src: '/listings/golbasi-koparan/temsili.jpg', caption: 'Temsili görsel – yapay zeka ile üretilmiştir, gerçek bir proje çizimi değildir.' },
    ],
    note: 'Bilgiler genel tanıtım amaçlıdır; güncel fiyat, hisse durumu ve tapu detayları için iletişime geçiniz. Temsili görsel, arazinin gelecekteki olası kullanımını canlandırmak amacıyla yapay zeka ile üretilmiştir.',
  },
];

export const allItems = [...listings.map((l) => ({ ...l, kind: 'ilan' })), ...projects.map((p) => ({ ...p, kind: 'proje' }))];

export default projects;
