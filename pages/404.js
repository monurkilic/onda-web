import Head from 'next/head';
import { waLink } from '../lib/whatsapp';

const LINKS = [
  { href: '/portfolio', title: 'Portföy ve projeler', text: 'Güncel ilanlar ve KW Borsa projeleri' },
  { href: '/kira-artis-hesaplama', title: 'Kira artış hesaplama', text: 'Bu ayın yasal üst sınırı' },
  { href: '/tools', title: 'Hesaplayıcılar', text: 'Kira artışı, satış masrafı, kredi, getiri' },
  { href: '/valuation', title: 'Ücretsiz değerleme', text: 'Mülkünüzün değerini birlikte çıkaralım' },
];

export default function NotFound() {
  return (
    <>
      <Head>
        <title>Sayfa bulunamadı | M. Onur Kılıç</title>
        <meta name="robots" content="noindex" />
      </Head>
      <style dangerouslySetInnerHTML={{ __html: `
        .nf { max-width: 900px; margin: 110px auto 120px; padding: 0 20px; color: #fff; text-align: center; }
        .nf-code { font-size: 6rem; font-weight: 900; color: #bd1e24; line-height: 1; margin: 0; letter-spacing: -2px; }
        .nf h1 { font-size: 2rem; font-weight: 800; margin: 18px 0 12px; }
        .nf p { color: #c8c8c8; font-size: 1.05rem; line-height: 1.7; margin: 0 auto 40px; max-width: 520px; }
        .nf-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; text-align: left; }
        .nf-grid a { display: block; background: #1a1a1a; border: 1px solid rgba(189,30,36,0.25); padding: 20px 22px; text-decoration: none; color: #fff; transition: .3s; }
        .nf-grid a:hover { border-color: #bd1e24; transform: translateY(-3px); }
        .nf-grid b { display: block; font-size: 1.05rem; margin-bottom: 6px; }
        .nf-grid span { color: #b5b5b5; font-size: 0.9rem; }
        .nf-actions { display: flex; gap: 12px; justify-content: center; flex-wrap: wrap; margin-top: 36px; }
        .nf-actions a { padding: 15px 26px; border-radius: 4px; font-weight: 800; font-size: 0.85rem; letter-spacing: 1px; text-decoration: none; }
        @media (max-width: 640px) { .nf-grid { grid-template-columns: 1fr; } .nf-code { font-size: 4.5rem; } .nf h1 { font-size: 1.5rem; } }
      `}} />
      <main className="nf">
        <p className="nf-code">404</p>
        <h1>Aradığınız sayfa bulunamadı</h1>
        <p>Sayfa taşınmış ya da kaldırılmış olabilir. Aşağıdaki sayfalardan devam edebilir veya doğrudan bana yazabilirsiniz.</p>
        <div className="nf-grid">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href}><b>{l.title} →</b><span>{l.text}</span></a>
          ))}
        </div>
        <div className="nf-actions">
          <a href="/" style={{ border: '1px solid rgba(255,255,255,0.3)', color: '#fff' }}>ANA SAYFA</a>
          <a href={waLink('404', 'Merhaba Onur Bey, sitenizde aradığım sayfayı bulamadım.')} target="_blank" rel="noreferrer" style={{ background: '#25D366', color: '#fff' }}>WHATSAPP'TAN YAZ</a>
        </div>
      </main>
    </>
  );
}
