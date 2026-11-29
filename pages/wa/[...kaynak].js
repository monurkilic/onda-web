import { useEffect } from 'react';
import Head from 'next/head';
import { useRouter } from 'next/router';
import { waDirect } from '../../lib/whatsapp';

// Ziyaretçiyi WhatsApp'a yönlendiren ara sayfa.
// Kısa bekleme, Web Analytics'in bu ziyareti kaydetmesi için.
export default function WhatsappRedirect() {
  const router = useRouter();
  const text = typeof router.query.text === 'string' ? router.query.text : '';
  const target = waDirect(text);

  useEffect(() => {
    if (!router.isReady) return;
    const t = setTimeout(() => window.location.replace(target), 700);
    return () => clearTimeout(t);
  }, [router.isReady, target]);

  return (
    <>
      <Head>
        <title>WhatsApp açılıyor… | M. Onur Kılıç</title>
        <meta name="robots" content="noindex, nofollow" />
      </Head>
      <main style={{ minHeight: '60vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '18px', padding: '40px 20px', textAlign: 'center' }}>
        <style>{`@keyframes wa-spin { to { transform: rotate(360deg); } }`}</style>
        <div aria-hidden="true" style={{ width: 42, height: 42, border: '4px solid rgba(37,211,102,0.25)', borderTopColor: '#25D366', borderRadius: '50%', animation: 'wa-spin 0.8s linear infinite' }} />
        <p role="status" style={{ color: '#fff', fontSize: '1.2rem', fontWeight: 700, margin: 0 }}>WhatsApp açılıyor…</p>
        <a href={target} style={{ color: '#25D366', fontWeight: 700 }}>Açılmazsa buraya dokunun</a>
      </main>
    </>
  );
}
