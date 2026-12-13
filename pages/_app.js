import { useEffect } from 'react';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/next';
import { Inter } from 'next/font/google';
import Layout from '../components/Layout';
import MetaPixel from '../components/MetaPixel';

// Yazı tipi sitenin kendi dosyalarından sunulur (Google'a ek istek yok, sayfalar daha hafif)
const inter = Inter({ subsets: ['latin', 'latin-ext'], weight: ['400', '500', '600', '700', '800', '900'], display: 'swap' });

// Kendi ziyaretlerini istatistikten çıkarmak için: siteyi bir kez
// ?analitik=kapat ile aç (tekrar açmak için ?analitik=ac). Ayar o tarayıcıda saklanır.
const FLAG = 'mk-analitik-kapali';
const isDisabled = () => {
  try { return window.localStorage.getItem(FLAG) === '1'; } catch { return false; }
};

function MyApp({ Component, pageProps, router }) {
  useEffect(() => {
    try {
      const v = new URLSearchParams(window.location.search).get('analitik');
      if (v === 'kapat') { window.localStorage.setItem(FLAG, '1'); alertLike('Bu tarayıcıdaki ziyaretler artık istatistiğe sayılmayacak.'); }
      if (v === 'ac') { window.localStorage.removeItem(FLAG); alertLike('Bu tarayıcıdaki ziyaretler yeniden sayılacak.'); }
    } catch {}
  }, []);

  const fontVar = <style dangerouslySetInnerHTML={{ __html: `:root{--font-inter:${inter.style.fontFamily};}` }} />;
  const analytics = <><Analytics beforeSend={(event) => (isDisabled() ? null : event)} /><SpeedInsights beforeSend={(event) => (isDisabled() ? null : event)} /></>;

  // Başka sitelere gömülen hesaplayıcılar menü ve footer olmadan açılır
  if (router.pathname.startsWith('/embed')) {
    return <>{fontVar}<Component {...pageProps} />{analytics}</>;
  }

  return (
    <Layout>
      <style dangerouslySetInnerHTML={{ __html: `:root{--font-inter:${inter.style.fontFamily};}` }} />
      <Component {...pageProps} />
      {analytics}
      <MetaPixel />
    </Layout>
  );
}

// Engelleyici alert yerine sayfanın altında kısa bir bilgi şeridi gösterir.
function alertLike(msg) {
  const el = document.createElement('div');
  el.textContent = msg;
  el.setAttribute('style', 'position:fixed;left:50%;bottom:24px;transform:translateX(-50%);background:#bd1e24;color:#fff;padding:12px 18px;border-radius:4px;font-weight:700;z-index:99999;font-size:14px;box-shadow:0 6px 20px rgba(0,0,0,.4)');
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 5000);
}

export default MyApp;
