/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      // Eski alan adları ana siteye yönlenir (Sanity paneli /studio hariç)
      {
        source: '/:path((?!studio).*)',
        has: [{ type: 'host', value: '(www\\.)?ondayatirim\\.com(\\.tr)?' }],
        destination: 'https://www.monurkilic.com/:path',
        permanent: true,
      },
      // .com.tr adresi ana siteye yönlenir
      {
        source: '/:path*',
        has: [{ type: 'host', value: '(www\\.)?monurkilic\\.com\\.tr' }],
        destination: 'https://www.monurkilic.com/:path*',
        permanent: true,
      },
      // Bölge analizleri kaldırıldı
      { source: '/regions', destination: '/portfolio', permanent: true },
      { source: '/regions/:slug*', destination: '/portfolio', permanent: true },
    ];
  },
};

module.exports = nextConfig;
