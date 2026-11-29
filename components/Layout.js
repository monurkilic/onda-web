import { useState, useEffect } from 'react';
import Head from 'next/head';
import { waLink } from '../lib/whatsapp';
import { useRouter } from 'next/router';

const SocialIcons = ({ size = 20 }) => (
  <div style={{ display: 'flex', gap: '20px', justifyContent: 'center' }}>
    <a href="https://www.instagram.com/monurkilic.kw" target="_blank" rel="noreferrer" style={{ color: '#e5484d' }}>
      <svg width={size} height={size} fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
    </a>
    <a href="https://www.facebook.com/profile.php?id=61579458574677" target="_blank" rel="noreferrer" style={{ color: '#e5484d' }}>
      <svg width={size} height={size} fill="currentColor" viewBox="0 0 24 24"><path d="M22.675 0h-21.35c-.732 0-1.325.593-1.325 1.325v21.351c0 .731.593 1.324 1.325 1.324h11.495v-9.294h-3.128v-3.622h3.128v-2.671c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12v9.293h6.116c.73 0 1.323-.593 1.323-1.325v-21.35c0-.732-.593-1.325-1.325-1.325z"/></svg>
    </a>
  </div>
);


const SITE_URL = 'https://www.monurkilic.com';

// Yasal bilgiler (alt bilgide gösterilir)
const MYK_BELGE_NO = 'YB0384/17UY0333-5/00/1494';
const KW_YETKI_BELGE_NO = ''; // İlanlar için yetkili işletmenin taşınmaz ticareti yetki belgesi numarası

// Sayfaya göre hazır WhatsApp mesajı (tıklama anında sayfa başlığından üretilir)
const buildWhatsappMessage = (pathname) => {
  const pageTitle = typeof document !== 'undefined' ? document.title.split('|')[0].trim() : '';
  if (pathname.startsWith('/portfolio/') && pageTitle) {
    return `Merhaba Onur Bey, web sitenizdeki "${pageTitle}" ilanıyla ilgili bilgi almak istiyorum.`;
  }
  if (pathname.startsWith('/projects/') && pageTitle) {
    return `Merhaba Onur Bey, web sitenizdeki "${pageTitle}" projesiyle ilgili fiyat ve sunum bilgisi almak istiyorum.`;
  }
  if (pathname.startsWith('/valuation')) {
    return 'Merhaba Onur Bey, mülkümün değerlemesi için görüşmek istiyorum.';
  }
  return 'Merhaba Onur Bey, web sitenizden ulaşıyorum.';
};

const FloatingWhatsapp = ({ pathname }) => (
  <a
    href={waLink('sabit-buton')}
    target="_blank"
    rel="noreferrer"
    aria-label="WhatsApp ile yazın"
    className="wa-float"
    onClick={(e) => {
      e.currentTarget.href = waLink('sabit-buton', buildWhatsappMessage(pathname));
    }}
  >
    <svg width="28" height="28" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/></svg>
  </a>
);

const NAV_LINKS = [
  { href: '/portfolio', label: 'PORTFÖY' },
  {
    href: '/tools', label: 'HESAPLAYICI',
    children: [
      { href: '/kira-artis-hesaplama', label: 'Kira Artış Hesaplama', desc: 'Bu ay kiraya en fazla ne kadar zam yapılabilir?' },
      { href: '/satis-masrafi-hesaplama', label: 'Satış Masrafı Hesaplama', desc: 'Tapu harcı, komisyon ve vergi: kim ne öder?' },
      { href: '/konut-kredisi-hesaplama', label: 'Konut Kredisi Hesaplama', desc: 'Aylık taksit, toplam geri ödeme, kalan borç' },
      { href: '/kira-getirisi-hesaplama', label: 'Kira Getirisi Hesaplama', desc: 'Net getiri ve amortisman süresi' },
      { href: '/tools', label: 'Tüm Hesaplayıcılar', desc: 'Hepsi tek sayfada' },
    ],
  },
  { href: '/blog', label: 'YAZILAR' },
  { href: '/about', label: 'HAKKIMDA' },
  { href: '/contact', label: 'İLETİŞİM' },
];
const CTA_LINK = { href: '/valuation', label: 'ÜCRETSİZ DEĞERLEME' };
const HOME_LINK = { href: '/', label: 'ANA SAYFA' };

export default function Layout({ children }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showTop, setShowTop] = useState(false);
  const router = useRouter();

  // Sayfa aşağı kaydırıldığında "yukarı çık" butonunu göster
  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 600);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isActive = (l) => {
    if (l.href === '/') return router.pathname === '/';
    if (l.children) return l.children.some((c) => router.pathname.startsWith(c.href));
    return router.pathname.startsWith(l.href);
  };
  // Mobil menü açıkken sayfa kaymasın; Esc ile kapansın
  useEffect(() => {
    if (!isMenuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => { if (e.key === 'Escape') setIsMenuOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => { document.body.style.overflow = prev; window.removeEventListener('keydown', onKey); };
  }, [isMenuOpen]);

  const getLinkColor = (path) => (isActive(typeof path === 'string' ? { href: path } : path) ? '#e5484d' : '#cccccc');
  // Footer kısa kalsın: hesaplayıcılar tek link (giriş sayfası)
  const footerLinks = [HOME_LINK, ...NAV_LINKS.map((l) => (l.children ? { href: l.href, label: 'HESAPLAYICILAR' } : l)), CTA_LINK];

  return (
    <div style={{backgroundColor: '#111111', color: '#fff', minHeight: '100vh', display: 'flex', flexDirection: 'column', overflowX: 'hidden'}}>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta property="og:image" content={`${SITE_URL}/paylasim-onur-kilic.jpg`} key="og:image" />
        <meta property="og:type" content="website" key="og:type" />
        {!(router.asPath || '').includes('[') && !router.pathname.startsWith('/wa') && router.pathname !== '/404' && (
          <link rel="canonical" href={`${SITE_URL}${((router.asPath || '/').split(/[?#]/)[0]).replace(/^\/index$/, '/')}`} />
        )}
      </Head>

      <style dangerouslySetInnerHTML={{ __html: `
        html, body, #__next, * { 
          font-family: var(--font-inter), 'Inter', system-ui, -apple-system, 'Segoe UI', sans-serif !important;
          box-sizing: border-box;
          -webkit-font-smoothing: antialiased;
        }

        /* Tüm Menü Linkleri İçin Pürüzsüz Geçiş Efekti (Header & Footer Ortak) */
        .nav-item-link {
          transition: color 0.3s cubic-bezier(0.25, 1, 0.5, 1);
        }
        .nav-item-link:hover {
          color: #e5484d !important;
        }

        /* Kurumsal İnce Çizgili Menü Butonu (CTA) */
        .nav-cta-button {
          border: 1px solid #bd1e24;
          padding: 8px 18px;
          border-radius: 4px;
          font-weight: 800;
          letter-spacing: 1px;
          transition: background 0.4s cubic-bezier(0.25, 1, 0.5, 1), color 0.4s cubic-bezier(0.25, 1, 0.5, 1), transform 0.4s cubic-bezier(0.25, 1, 0.5, 1);
          text-decoration: none;
          margin-left: 10px;
        }
        /* Açılır alt menü */
        .nav-dd { position: relative; display: flex; align-items: center; }
        .nav-dd-caret { font-size: 0.65rem; margin-left: 2px; }
        .nav-dd-menu { position: absolute; top: 100%; left: 50%; transform: translate(-50%, 8px); min-width: 290px; padding-top: 14px; background: transparent; opacity: 0; visibility: hidden; transition: opacity .2s, transform .2s, visibility .2s; z-index: 1100; }
        .nav-dd-menu::before { content: ''; position: absolute; inset: 14px 0 0 0; background: #1a1a1a; border: 1px solid rgba(189,30,36,0.35); box-shadow: 0 16px 40px rgba(0,0,0,0.55); z-index: -1; }
        .nav-dd:hover .nav-dd-menu, .nav-dd:focus-within .nav-dd-menu { opacity: 1; visibility: visible; transform: translate(-50%, 0); }
        .nav-dd-menu a { display: block; padding: 14px 18px; text-decoration: none; border-left: 3px solid transparent; transition: background .2s, border-color .2s; }
        .nav-dd-menu a:hover, .nav-dd-menu a.active { background: #222; border-left-color: #bd1e24; }
        .nav-dd-menu b { display: block; color: #fff; font-size: 0.85rem; font-weight: 800; letter-spacing: 0.5px; margin-bottom: 4px; }
        .nav-dd-menu span { display: block; color: #b5b5b5; font-size: 0.75rem; font-weight: 500; letter-spacing: 0; line-height: 1.4; }

        .nav-cta-button:hover {
          background: #bd1e24;
          color: #ffffff !important;
          transform: translateY(-1px);
        }

        .hamburger { display: none; cursor: pointer; flex-direction: column; gap: 5px; z-index: 9999; }
        .hamburger div { width: 25px; height: 3px; background: #bd1e24; transition: 0.3s; }
        .mobile-overlay { position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: #111111; z-index: 9000; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 24px; transform: translateX(100%); transition: 0.4s cubic-bezier(0.25, 1, 0.5, 1); }
        .mobile-overlay.active { transform: translateX(0); }

        /* Sabit WhatsApp Butonu */
        .wa-float { position: fixed; right: 22px; bottom: 22px; width: 58px; height: 58px; border-radius: 50%; background: #25D366; color: #ffffff; display: flex; align-items: center; justify-content: center; box-shadow: 0 8px 24px rgba(0,0,0,0.45); z-index: 8000; transition: transform 0.3s cubic-bezier(0.25, 1, 0.5, 1), background 0.3s; }
        .wa-float:hover { transform: scale(1.08); background: #1ebe5b; }
        @media (max-width: 768px) { .wa-float { right: 16px; bottom: 16px; width: 54px; height: 54px; } }

        /* Sayfanın başına dön butonu (WhatsApp butonunun üstünde) */
        .to-top { position: fixed; right: 29px; bottom: 94px; width: 44px; height: 44px; border-radius: 50%; border: 1px solid rgba(255,255,255,0.25); background: rgba(26,26,26,0.92); color: #fff; font-size: 1.2rem; font-weight: 700; cursor: pointer; z-index: 8000; opacity: 0; pointer-events: none; transform: translateY(10px); transition: opacity 0.3s, transform 0.3s, background 0.3s; }
        .to-top.visible { opacity: 1; pointer-events: auto; transform: translateY(0); }
        .to-top:hover { background: #bd1e24; border-color: #bd1e24; }
        @media (max-width: 768px) { .to-top { right: 16px; bottom: 78px; width: 40px; height: 40px; } }

        /* Mobil alt çubuk: Ara · WhatsApp · Değerleme */
        .m-bar { display: none; }
        @media (max-width: 768px) {
          .m-bar { display: grid; grid-template-columns: 1fr 1fr 1fr; position: fixed; left: 0; right: 0; bottom: 0; z-index: 8500; background: #161616; border-top: 1px solid rgba(189,30,36,0.35); padding-bottom: env(safe-area-inset-bottom); box-shadow: 0 -6px 20px rgba(0,0,0,0.4); }
          .m-bar a { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 3px; padding: 9px 4px 10px; color: #fff; text-decoration: none; font-size: 0.68rem; font-weight: 800; letter-spacing: 1px; min-height: 58px; }
          .m-bar a span { font-size: 1.15rem; line-height: 1; }
          .m-bar a + a { border-left: 1px solid rgba(255,255,255,0.08); }
          .m-bar-wa { color: #25D366 !important; }
          .m-bar-cta { background: #bd1e24; }
          .wa-float { display: none !important; }
          .site-footer { padding-bottom: 110px !important; }
        }

        /* Mobil menü kapatma */
        .menu-close { position: absolute; top: 18px; right: 22px; width: 44px; height: 44px; border: 1px solid rgba(255,255,255,0.2); background: transparent; color: #fff; font-size: 1.3rem; border-radius: 50%; cursor: pointer; }
        .menu-close:hover { border-color: #bd1e24; color: #e5484d; }
        
        @media (max-width: 1100px) {
          .desktop-nav { display: none !important; }
          .hamburger { display: flex !important; }
        }
      `}} />

      {/* HEADER SECTION */}
      <nav style={{padding: '20px 30px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid rgba(189,30,36,0.1)', background: '#111111', position: 'sticky', top: 0, zIndex: 1000}}>
        <a href="/" style={{display: 'flex', alignItems: 'center', gap: '15px', textDecoration: 'none'}}>
          <img src="/KellerWilliams_Prim_Logo_RGB-rev.png" style={{height: '32px', objectFit: 'contain'}} alt="Keller Williams" />
          <span style={{color: '#ffffff', fontWeight: '900', letterSpacing: '2px', fontSize: '1.05rem', textTransform: 'uppercase'}}>M. ONUR KILIÇ</span>
        </a>
        
        <div className="desktop-nav" style={{display: 'flex', gap: '28px', fontSize: '0.8rem', alignItems: 'center'}}>
          {NAV_LINKS.map((l) => l.children ? (
            <div key={l.href} className="nav-dd">
              <a href={l.href} className="nav-item-link" aria-haspopup="true" style={{color: getLinkColor(l), textDecoration: 'none', fontWeight: '800', letterSpacing: '1px'}}>{l.label} <span className="nav-dd-caret">▾</span></a>
              <div className="nav-dd-menu" role="menu">
                {l.children.map((c) => (
                  <a key={c.href} href={c.href} role="menuitem" className={router.pathname === c.href ? 'active' : ''}>
                    <b>{c.label}</b><span>{c.desc}</span>
                  </a>
                ))}
              </div>
            </div>
          ) : (
            <a key={l.href} href={l.href} className="nav-item-link" style={{color: getLinkColor(l), textDecoration: 'none', fontWeight: '800', letterSpacing: '1px'}}>{l.label}</a>
          ))}
          <a href={CTA_LINK.href} className="nav-cta-button" style={{color: router.pathname === CTA_LINK.href ? '#ffffff' : '#e5484d', background: router.pathname === CTA_LINK.href ? '#bd1e24' : 'transparent'}}>
            {CTA_LINK.label}
          </a>
        </div>

        <div className="hamburger" role="button" tabIndex={0} aria-label="Menüyü aç" aria-expanded={isMenuOpen} onClick={() => setIsMenuOpen(!isMenuOpen)} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') setIsMenuOpen(!isMenuOpen); }}>
          <div style={{transform: isMenuOpen ? 'rotate(45deg) translate(5px, 6px)' : 'none'}}></div>
          <div style={{opacity: isMenuOpen ? 0 : 1}}></div>
          <div style={{transform: isMenuOpen ? 'rotate(-45deg) translate(5px, -6px)' : 'none'}}></div>
        </div>
      </nav>

      {/* MOBİL PANEL */}
      <div className={`mobile-overlay ${isMenuOpen ? 'active' : ''}`} aria-hidden={!isMenuOpen} onClick={(e) => { if (e.target === e.currentTarget) setIsMenuOpen(false); }}>
        <button type="button" className="menu-close" aria-label="Menüyü kapat" onClick={() => setIsMenuOpen(false)}>✕</button>
        {[HOME_LINK, ...NAV_LINKS].map((l) => l.children ? (
          <div key={l.href} style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px'}}>
            <span style={{color: getLinkColor(l), fontSize: '1.25rem', fontWeight: '900', letterSpacing: '1px'}}>{l.label}</span>
            {l.children.map((c) => (
              <a key={c.href} href={c.href} style={{color: router.pathname === c.href ? '#e5484d' : '#b5b5b5', fontSize: '1rem', textDecoration: 'none', fontWeight: '700'}} onClick={() => setIsMenuOpen(false)}>{c.label}</a>
            ))}
          </div>
        ) : (
          <a key={l.href} href={l.href} style={{color: getLinkColor(l), fontSize: '1.25rem', textDecoration: 'none', fontWeight: '900', letterSpacing: '1px'}} onClick={() => setIsMenuOpen(false)}>{l.label}</a>
        ))}
        <a href={CTA_LINK.href} style={{display: 'block', width: '80%', textAlign: 'center', padding: '16px', background: '#bd1e24', color: '#ffffff', textDecoration: 'none', fontWeight: '900', fontSize: '1.1rem', borderRadius: '4px', marginTop: '20px', letterSpacing: '1px'}} onClick={() => setIsMenuOpen(false)}>
          {CTA_LINK.label}
        </a>
      </div>

      {/* SAYFA İÇERİKLERİ */}
      <main style={{flex: 1}}>{children}</main>

      {/* FOOTER SECTION - Bütünsel ve Senkronize Yeni Yapı */}
      <footer className="site-footer" style={{padding: '60px 20px', borderTop: '1px solid rgba(189,30,36,0.1)', textAlign: 'center', background: '#161616', marginTop: '40px'}}>
        <div style={{marginBottom: '30px'}}><SocialIcons size={24} /></div>
        
        {/* İsimleri senkronize edilmiş, pürüzsüz animasyonlu şık footer sitemapi */}
        <div style={{display: 'flex', justifyContent: 'center', gap: '25px', fontSize: '0.75rem', flexWrap: 'wrap', marginBottom: '25px'}}>
          {footerLinks.map((l) => (
            <a key={l.href} href={l.href} className="nav-item-link" style={{color: getLinkColor(l.href), textDecoration: 'none', fontWeight: '800', letterSpacing: '1px'}}>{l.label}</a>
          ))}
        </div>

        <p style={{fontSize: '0.75rem', opacity: 0.8, letterSpacing: '0.5px', fontWeight: '500', lineHeight: '1.8', margin: '0 0 10px 0'}}>
          M. Onur Kılıç · Keller Williams Borsa · MYK Seviye 5 Sorumlu Emlak Danışmanı belgesi · Belge No: {MYK_BELGE_NO}<br />
          Ofisler: Beytepe, Kanuni Sultan Süleyman Blv 18/AA D:1, 06800 Çankaya/Ankara · One Tower, Oran Mah. Kudüs Cad. No: 6/A, Daire: 16-01, Çankaya/Ankara
          {KW_YETKI_BELGE_NO && <><br />İlanlar Keller Williams Borsa yetkisiyle yayınlanır · Yetki Belgesi No: {KW_YETKI_BELGE_NO}</>}
        </p>
        <p style={{fontSize: '0.75rem', opacity: 0.7, letterSpacing: '0.5px', fontWeight: '500', lineHeight: '1.7'}}>
          Her Keller Williams ofisi bağımsız mülkiyet ve işletmedir. <br />
          © {new Date().getFullYear()} M. Onur Kılıç · <a href="/privacy-policy" style={{color: 'inherit'}}>Gizlilik ve KVKK Aydınlatma Metni</a>
        </p>
      </footer>

      {!router.pathname.startsWith('/studio') && !router.pathname.startsWith('/wa') && <FloatingWhatsapp pathname={router.asPath} />}
      {!router.pathname.startsWith('/studio') && !router.pathname.startsWith('/wa') && (
        <nav className="m-bar" aria-label="Hızlı iletişim">
          <a href="tel:+905416406909"><span aria-hidden="true">📞</span>ARA</a>
          <a href={waLink('alt-cubuk')} target="_blank" rel="noreferrer" className="m-bar-wa"
            onClick={(e) => { e.currentTarget.href = waLink('alt-cubuk', buildWhatsappMessage(router.asPath)); }}>
            <span aria-hidden="true">💬</span>WHATSAPP
          </a>
          <a href="/valuation" className="m-bar-cta"><span aria-hidden="true">🏠</span>DEĞERLEME</a>
        </nav>
      )}
      {!router.pathname.startsWith('/studio') && (
        <button
          type="button"
          aria-label="Sayfanın başına dön"
          className={`to-top ${showTop ? 'visible' : ''}`}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          ↑
        </button>
      )}
    </div>
  );
}
