import { useEffect } from 'react';
import Head from 'next/head';
import { useRouter } from 'next/router';
import projects from '../../data/projects';

// Site içi ölçüm sayfası: /git/<hedef>/<kaynak...>
// Bilgi sayfalarındaki proje kartları buradan geçer; Vercel Web Analytics
// bu adresi sayfa görüntülemesi olarak sayar (ücretsiz planda UTM kırılımı yok).
// Örnek: /git/ac-infinity/blog/2027-tapu-masraflari -> /projects/ac-infinity
const SABIT = { portfoy: '/portfolio', degerleme: '/valuation' };

const hedefYolu = (hedef) => {
  if (SABIT[hedef]) return SABIT[hedef];
  if (projects.some((p) => p.slug === hedef)) return `/projects/${hedef}`;
  return '/portfolio';
};

export default function IcYonlendirme() {
  const router = useRouter();
  const yol = Array.isArray(router.query.yol) ? router.query.yol : [];
  const target = hedefYolu(yol[0]);

  useEffect(() => {
    if (!router.isReady) return;
    const t = setTimeout(() => window.location.replace(target), 350);
    return () => clearTimeout(t);
  }, [router.isReady, target]);

  return (
    <>
      <Head>
        <title>Yönlendiriliyor… | M. Onur Kılıç</title>
        <meta name="robots" content="noindex, nofollow" />
      </Head>
      <main style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '40px 20px' }}>
        <style>{`@keyframes git-spin { to { transform: rotate(360deg); } }`}</style>
        <div aria-hidden="true" style={{ width: 36, height: 36, border: '4px solid rgba(189,30,36,0.25)', borderTopColor: '#bd1e24', borderRadius: '50%', animation: 'git-spin 0.8s linear infinite' }} />
        <a href={target} style={{ position: 'absolute', left: -9999 }}>Devam et</a>
      </main>
    </>
  );
}
