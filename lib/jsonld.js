// Google için yapılandırılmış veri. Unvan kuralı: "Keller Williams danışmanı" ifadesi kullanılmaz.
const SITE_URL = 'https://www.monurkilic.com';

export const PERSON_JSONLD = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  '@id': `${SITE_URL}/#onur`,
  name: 'M. Onur Kılıç',
  url: 'https://www.monurkilic.com',
  image: 'https://www.monurkilic.com/onur-kilic.jpg',
  telephone: '+90 541 640 69 09',
  email: 'hello@monurkilic.com',
  description: 'Arsa, konut ve yurt içi / yurt dışı yatırım projelerinde şeffaf bilgi, hesaba dayalı karar.',
  worksFor: {
    '@type': 'Organization',
    name: 'Keller Williams Borsa',
    address: [
      { '@type': 'PostalAddress', streetAddress: 'Kanuni Sultan Süleyman Blv 18/AA D:1', addressLocality: 'Çankaya', addressRegion: 'Ankara', postalCode: '06800', addressCountry: 'TR' },
      { '@type': 'PostalAddress', streetAddress: 'One Tower, Oran Mah. Kudüs Cad. No: 6/A, Daire: 16-01', addressLocality: 'Çankaya', addressRegion: 'Ankara', addressCountry: 'TR' },
    ],
  },
  hasCredential: {
    '@type': 'EducationalOccupationalCredential',
    name: 'MYK Seviye 5 Sorumlu Emlak Danışmanı Mesleki Yeterlilik Belgesi',
    credentialCategory: 'Mesleki Yeterlilik Belgesi',
    recognizedBy: { '@type': 'Organization', name: 'Mesleki Yeterlilik Kurumu' },
  },
  areaServed: { '@type': 'City', name: 'Ankara' },
  knowsAbout: ['Konut', 'Arsa', 'Konut yapı kooperatifleri', 'Kira artışı', 'Gayrimenkul yatırımı'],
  sameAs: ['https://www.instagram.com/monurkilic.kw', 'https://www.facebook.com/profile.php?id=61579458574677'],
};

export const WEBSITE_JSONLD = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${SITE_URL}/#site`,
  name: 'M. Onur Kılıç',
  url: SITE_URL,
  inLanguage: 'tr-TR',
  publisher: { '@id': `${SITE_URL}/#onur` },
};

export const CONTACT_JSONLD = {
  '@context': 'https://schema.org',
  '@type': 'ContactPage',
  name: 'İletişim | M. Onur Kılıç',
  url: `${SITE_URL}/contact`,
  mainEntity: PERSON_JSONLD,
};

export const breadcrumb = (items) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: `${SITE_URL}${it.path}` })),
});
