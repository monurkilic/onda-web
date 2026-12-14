import { useEffect } from 'react';
import Head from 'next/head';
import { useRouter } from 'next/router';
import { KIRA_ORANI } from '../data/kira';
import { FeaturedProjects } from '../components/Promo';

// Tüm hesaplayıcıların giriş sayfası
const fmtRate = (n) => n.toLocaleString('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

const TOOLS = [
  { href: '/kira-artis-hesaplama', title: 'Kira Artış Hesaplama', text: `Bu ay kiraya yasal olarak en fazla ne kadar zam yapılabilir? ${KIRA_ORANI.ay}: %${fmtRate(KIRA_ORANI.oran)}`, tag: 'Kiracı · Ev sahibi' },
  { href: '/satis-masrafi-hesaplama', title: 'Satış Masrafı Hesaplama', text: 'Tapu harcı, hizmet bedeli, döner sermaye ve vergi: alıcı ve satıcı ne öder, satıcının eline ne geçer?', tag: 'Alıcı · Satıcı' },
  { href: '/konut-kredisi-hesaplama', title: 'Konut Kredisi Hesaplama', text: 'Aylık taksit, toplam geri ödeme ve yıl yıl kalan borç.', tag: 'Alıcı' },
  { href: '/kira-getirisi-hesaplama', title: 'Kira Getirisi Hesaplama', text: 'Bir evin brüt ve net kira getirisi, masraflarla birlikte amortisman süresi.', tag: 'Yatırımcı' },
];

const TOOLS_JSONLD = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'Ücretsiz emlak hesaplayıcıları',
  itemListElement: TOOLS.map((t, i) => ({ '@type': 'ListItem', position: i + 1, name: t.title, url: `https://www.monurkilic.com${t.href}` })),
};

export default function Tools() {
  const router = useRouter();

  // Eski paylaşım linkleri (/tools?fiyat=...&kira=...) kira getirisi sayfasına gider
  useEffect(() => {
    if (!router.isReady) return;
    const q = router.query;
    if (q.fiyat || q.kira) router.replace({ pathname: '/kira-getirisi-hesaplama', query: q });
  }, [router.isReady]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <>
      <Head>
        <title>Emlak Hesaplayıcıları: Kira, Masraf, Kredi | M. Onur Kılıç</title>
        <meta name="description" content="Ücretsiz emlak hesaplayıcıları: kira artış oranı, ev satış masrafı (tapu harcı, komisyon, vergi), konut kredisi taksiti ve kira getirisi hesaplama." />
        <meta property="og:title" content="Emlak Hesaplayıcıları | M. Onur Kılıç" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(TOOLS_JSONLD) }} />
      </Head>

      <style dangerouslySetInnerHTML={{ __html: `
        .hub { max-width: 1100px; margin: 120px auto; padding: 0 20px; color: #fff; }
        .hub h1 { color: #e5484d; font-size: 3rem; font-weight: 800; letter-spacing: 6px; text-transform: uppercase; text-align: center; margin: 0 0 18px 0; }
        .hub-lead { text-align: center; color: #ccc; max-width: 680px; margin: 0 auto 55px auto; line-height: 1.7; font-weight: 500; }
        .hub-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; }
        .hub-card { display: flex; flex-direction: column; background: #1a1a1a; border: 1px solid rgba(189,30,36,0.3); border-top: 4px solid #bd1e24; padding: 32px; text-decoration: none; color: #fff; transition: .3s; min-height: 220px; }
        .hub-card:hover { border-color: #bd1e24; transform: translateY(-4px); box-shadow: 0 18px 40px rgba(0,0,0,0.45); }
        .hub-card small { font-size: 0.72rem; font-weight: 800; letter-spacing: 1.5px; text-transform: uppercase; color: #a8a8a8; margin-bottom: 12px; }
        .hub-card b { font-size: 1.45rem; font-weight: 800; margin-bottom: 12px; }
        .hub-card span { color: #c4c4c4; line-height: 1.65; flex: 1; }
        .hub-card em { font-style: normal; color: #e5484d; font-weight: 800; letter-spacing: 1px; font-size: 0.85rem; margin-top: 18px; }
        @media (max-width: 800px) {
          .hub { margin: 60px auto; }
          .hub h1 { font-size: 1.9rem; letter-spacing: 3px; }
          .hub-grid { grid-template-columns: 1fr; }
          .hub-card { min-height: 0; padding: 26px 20px; }
        }
      `}} />

      <main className="hub">
        <h1>Emlak Hesaplayıcıları</h1>
        <p className="hub-lead">Alırken, satarken ya da kiralarken ihtiyaç duyacağınız hesaplar. Ücretsiz, kayıt gerektirmez; sonucu tek tıkla paylaşabilirsiniz.</p>
        <div className="hub-grid">
          {TOOLS.map((t) => (
            <a key={t.href} href={t.href} className="hub-card">
              <small>{t.tag}</small>
              <b>{t.title}</b>
              <span>{t.text}</span>
              <em>HESAPLA →</em>
            </a>
          ))}
        </div>
        <FeaturedProjects kaynak="tools" sub="Hesabınızı yaptıysanız satıştaki projelerden ikisine de göz atın." />
      </main>
    </>
  );
}
