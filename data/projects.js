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
  {
    slug: 'ingiltere-hartlepool',
    title: 'İngiltere Hartlepool Kurumsal Kiracılı Konut',
    type: 'Sterlin Bazlı Kira Geliri',
    location: 'İngiltere / Hartlepool',
    price: '£119.000',
    summary: '£119.000 tüm masraflar dahil · Yıllık £11.400 kira · Belediyeyle 7 yıllık kira sözleşmesi · Freehold tapu',
    description: [
      'Kuzey İngiltere’de, Hartlepool’da social housing (sosyal konut) modeline uygun hale getirilmiş, aile kiracı profiline yönelik terraced house tipi konutlar. Mülkler yenilenip kurumsal kiralamaya hazır şekilde teslim edilir.',
      'Kiracı doğrudan İngiliz belediyesidir: kira, şahıslarla değil belediyeyle yapılan 7 yıllık sözleşmeye (lease) bağlıdır ve İngiltere’nin enflasyon endeksi CPI’a göre artar. Kira geliri sterlin bazlıdır; mülk yönetimi profesyonel olarak yürütülür.',
      'Tapu freehold’dur: konutla birlikte oturduğu arsanın da tam mülkiyeti yatırımcıya geçer. 3 odalı ve 2 odalı iki mülk tipi bulunur, ikisinin de fiyatı ve kirası aynıdır.',
    ],
    facts: [
      { label: 'Satış Fiyatı', value: '£119.000 (masraflar dahil)' },
      { label: 'Yıllık Kira', value: '£11.400' },
      { label: 'Brüt Kira Getirisi', value: '≈ %9,6' },
      { label: 'Kiracı', value: 'İngiliz belediyesi' },
      { label: 'Kira Sözleşmesi', value: '7 yıl, CPI artışlı' },
      { label: 'Tapu', value: 'Freehold (konut + arsa)' },
      { label: 'Mülk Tipi', value: '3 veya 2 odalı terraced house' },
      { label: 'Alan', value: '70–100 m²' },
    ],
    cover: '/projects/ingiltere-hartlepool/konut.jpg',
    gallery: [
      { src: '/projects/ingiltere-hartlepool/konut.jpg', caption: 'Hartlepool’daki konutlardan biri' },
    ],
    instagramUrl: 'https://www.instagram.com/reel/DZcbrgEIs2u/',
    note: 'Bu proje Keller Williams Borsa ofisinin pazarlamasını yaptığı bir projedir. Belirtilen getiri brüttür; İngiltere’deki vergiler, sigorta ve yönetim giderleri ile döviz kuru riski ayrıca değerlendirilmelidir. Bilgiler genel tanıtım amaçlıdır ve yatırım tavsiyesi değildir.',
  },
  {
    slug: 'infinity-candarli',
    title: 'Infinity Çandarlı',
    type: '1+1 ve 2+1 Rezidans',
    location: 'İzmir / Dikili / Çandarlı',
    summary: 'Ege’de 9 blok, 153 daireli site · 1+1 ve 2+1 seçenekler · Nisan–Temmuz 2027 teslim · Esnek ödeme planı',
    description: [
      'Infinity Çandarlı, İzmir Dikili’ye bağlı Çandarlı Mahallesi’nde, 6.189,99 m² arsa üzerinde 9 blok ve 153 daireden oluşan bir site projesidir. Bloklar 4 katlıdır; 1+1 ve 2+1 daire seçenekleri bulunur.',
      'Sitede açık havuz ve havuz başı bar, zeytin ağaçlı peyzaj, her blokta elektrikli araç şarj istasyonu, 7/24 güvenlik ve concierge hizmeti planlanmıştır. Site sakinleri için özel sahil kullanımı ve sahile servis (shuttle) sunulur.',
      'Projenin tapusu ve yapı ruhsatı hazırdır; teslim Nisan–Temmuz 2027 olarak planlanmıştır. Lansmana özel esnek ödeme planları mevcuttur.',
    ],
    facts: [
      { label: 'Daire Tipleri', value: '1+1 ve 2+1' },
      { label: 'Site', value: '9 blok · 153 daire · 4 kat' },
      { label: 'Arsa Alanı', value: '6.189,99 m²' },
      { label: 'Ada / Parsel', value: '318 / 1' },
      { label: 'Tapu ve Ruhsat', value: 'Hazır' },
      { label: 'Teslim', value: 'Nisan – Temmuz 2027' },
      { label: 'Ödeme', value: 'Esnek ödeme planı' },
      { label: 'Fiyat', value: 'Güncel stok ve fiyat için iletişime geçin' },
    ],
    distances: [
      { label: 'Çandarlı Merkez', value: '10 km' },
      { label: 'Dikili Merkez', value: '23 km' },
      { label: 'Ayvalık', value: '63 km' },
      { label: 'İzmir', value: '98 km' },
      { label: 'Edremit Havalimanı', value: '98 km' },
      { label: 'Adnan Menderes Havalimanı', value: '130 km' },
    ],
    cover: '/projects/infinity-candarli/kus-bakisi.jpg',
    gallery: [
      { src: '/projects/infinity-candarli/kus-bakisi.jpg', caption: 'Mimari görselleştirme' },
      { src: '/projects/infinity-candarli/havuz.jpg', caption: 'Havuz alanı – mimari görselleştirme' },
      { src: '/projects/infinity-candarli/bolge.jpg', caption: 'Çandarlı bölgesi' },
      { src: '/projects/infinity-candarli/bloklar.jpg', caption: 'Bloklar – mimari görselleştirme' },
    ],
    instagramUrl: 'https://www.instagram.com/reel/DYrdxrKI9E8/',
    note: 'Bu proje Keller Williams Borsa ofisinin pazarlamasını yaptığı bir projedir. Proje görselleri mimari görselleştirmedir; nihai uygulama farklılık gösterebilir. Güncel stok, kat planları ve ödeme koşulları için iletişime geçiniz.',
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
    instagramUrl: 'https://www.instagram.com/reel/Ddi3tqDI-3D/',
    note: 'Bilgiler genel tanıtım amaçlıdır; güncel fiyat, hisse durumu ve tapu detayları için iletişime geçiniz. Temsili görsel, arazinin gelecekteki olası kullanımını canlandırmak amacıyla yapay zeka ile üretilmiştir.',
  },
];

export const allItems = [...listings.map((l) => ({ ...l, kind: 'ilan' })), ...projects.map((p) => ({ ...p, kind: 'proje' }))];

export default projects;
