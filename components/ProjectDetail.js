import { useState } from 'react';
import Head from 'next/head';
import { waLink } from '../lib/whatsapp';
import { allItems } from '../data/projects';
import { kart } from './Promo';

const SITE_URL = 'https://www.monurkilic.com';

export default function ProjectDetail({ project, kind = 'proje' }) {
  const [openIndex, setOpenIndex] = useState(null);
  const isListing = kind === 'ilan';
  const images = (project.gallery || [project.cover]).map((g) => (typeof g === 'string' ? { src: g } : g));
  const pagePath = isListing ? `/portfolio/${project.slug}` : `/projects/${project.slug}`;

  const whatsappMessage = isListing
    ? `Merhaba Onur Bey, web sitenizdeki "${project.title}" (${project.location}) ilanıyla ilgili bilgi almak istiyorum.`
    : `Merhaba Onur Bey, web sitenizdeki "${project.title}" (${project.location}) projesiyle ilgili fiyat ve sunum bilgisi almak istiyorum.`;
  const shareText = `${project.title} (${project.location}): ${SITE_URL}${pagePath}`;
  const shareUrl = `https://wa.me/?text=${encodeURIComponent(shareText)}`;
  const others = allItems.filter((x) => x.slug !== project.slug).slice(0, 3);
  const whatsappUrl = waLink(`${isListing ? 'ilan' : 'proje'}/${project.slug}`, whatsappMessage);
  const shareDescription = `${project.type} · ${project.location} · ${project.summary}`;

  const prev = () => setOpenIndex((i) => (i - 1 + images.length) % images.length);
  const next = () => setOpenIndex((i) => (i + 1) % images.length);

  return (
    <>
      <Head>
        <title>{`${project.title} | ${isListing ? 'İlan' : 'KW Borsa Projesi'} - M. Onur Kılıç`}</title>
        <meta name="description" content={shareDescription} />
        <meta property="og:title" content={`${project.title} | M. Onur Kılıç`} />
        <meta property="og:description" content={shareDescription} />
        <meta key="og:type" property="og:type" content="website" />
        <meta property="og:url" content={`${SITE_URL}${pagePath}`} />
        <meta key="og:image" property="og:image" content={`${SITE_URL}${project.cover}`} />
      </Head>

      <style dangerouslySetInnerHTML={{ __html: `
        .pj { max-width: 1100px; margin: 100px auto; padding: 0 20px; color: #fff; }
        .pj-badge { display: inline-block; background: rgba(189,30,36,0.15); color: #e5484d; border: 1px solid #bd1e24; padding: 6px 14px; font-size: 0.72rem; font-weight: 800; letter-spacing: 1px; border-radius: 20px; text-transform: uppercase; margin-bottom: 18px; }
        .pj h1 { font-size: 2.6rem; font-weight: 800; margin: 0 0 8px 0; }
        .pj-loc { color: #e5484d; letter-spacing: 2px; font-weight: 600; margin: 0 0 30px 0; }

        .pj-gallery { display: grid; grid-template-columns: 2fr 1fr; gap: 10px; height: 480px; border-radius: 6px; overflow: hidden; margin-bottom: 40px; }
        .pj-gallery img { width: 100%; height: 100%; object-fit: cover; cursor: pointer; transition: filter 0.3s; display: block; }
        .pj-gallery.single { grid-template-columns: 1fr; height: 520px; }
        .pj-gallery img:hover { filter: brightness(0.85); }
        .pj-side { display: grid; grid-template-rows: 1fr 1fr; gap: 10px; min-height: 0; }
        .pj-fig { position: relative; margin: 0; min-height: 0; height: 100%; overflow: hidden; }
        .pj-fig figcaption { position: absolute; left: 0; right: 0; bottom: 0; background: linear-gradient(transparent, rgba(0,0,0,0.85)); color: #eee; font-size: 0.72rem; padding: 20px 12px 8px 12px; font-weight: 600; pointer-events: none; }
        .lb-cap { position: absolute; bottom: 52px; color: #eee; font-size: 0.85rem; text-align: center; padding: 0 20px; }

        .pj-body { display: grid; grid-template-columns: 1.4fr 1fr; gap: 40px; align-items: start; }
        .pj-text { background: #f7f5f2; color: #2a2a2a; padding: 36px 38px; border-radius: 6px; }
        .pj-text p { color: #2a2a2a; line-height: 1.8; font-size: 1.05rem; font-weight: 400; margin: 0 0 18px 0; }
        .pj-text p:last-of-type { margin-bottom: 0; }
        .pj-text .pj-facts { background: #ffffff; border: 1px solid #e6e0da; }
        .pj-text .pj-facts h2 { color: #bd1e24; }
        .pj-text .pj-row { border-bottom-color: #eeeae6; }
        .pj-text .pj-row span:first-child { color: #666666; }
        .pj-text .pj-row span:last-child { color: #111111; }

        .pj-facts { background: #1a1a1a; border: 1px solid rgba(189,30,36,0.2); padding: 28px; }
        .pj-facts h2 { color: #e5484d; font-size: 0.85rem; letter-spacing: 2px; margin: 0 0 18px 0; }
        .pj-row { display: flex; justify-content: space-between; gap: 15px; padding: 10px 0; border-bottom: 1px solid rgba(255,255,255,0.07); font-size: 0.92rem; }
        .pj-row:last-child { border: none; }
        .pj-row span:first-child { color: #b5b5b5; }
        .pj-row span:last-child { font-weight: 700; text-align: right; }

        .pj-actions { display: flex; flex-direction: column; gap: 12px; margin-top: 20px; }
        .pj-wa { display: block; text-align: center; background: #25D366; color: #fff; padding: 18px; text-decoration: none; font-weight: 800; letter-spacing: 1px; border-radius: 4px; transition: 0.3s; }
        .pj-wa:hover { background: #1ebe5b; }
        .pj-ig { display: block; text-align: center; border: 1px solid #bd1e24; color: #e5484d; padding: 16px; text-decoration: none; font-weight: 800; letter-spacing: 1px; border-radius: 4px; transition: 0.3s; }
        .pj-ig:hover { background: #bd1e24; color: #fff; }

        .pj-share { display: flex; align-items: center; justify-content: center; gap: 10px; border: 1px solid rgba(255,255,255,0.25); color: #fff; padding: 15px; text-decoration: none; font-weight: 800; letter-spacing: 1px; border-radius: 4px; transition: 0.3s; font-size: 0.9rem; }
        .pj-share:hover { border-color: #25D366; color: #25D366; }

        .pj-others { margin-top: 80px; border-top: 1px solid rgba(189,30,36,0.25); padding-top: 50px; }
        .pj-others h2 { font-size: 0.95rem; letter-spacing: 3px; font-weight: 800; margin: 0 0 28px 0; border-left: 3px solid #bd1e24; padding-left: 14px; }
        .pj-others-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 24px; }
        .pj-other { display: flex; flex-direction: column; background: #1a1a1a; border: 1px solid rgba(189,30,36,0.15); text-decoration: none; color: #fff; transition: 0.3s; }
        .pj-other:hover { border-color: #bd1e24; transform: translateY(-4px); }
        .pj-other img { width: 100%; height: 180px; object-fit: cover; display: block; }
        .pj-other div { padding: 18px 20px 22px; display: flex; flex-direction: column; gap: 6px; }
        .pj-other b { font-size: 1.05rem; line-height: 1.35; }
        .pj-other-type { font-size: 0.7rem; font-weight: 800; letter-spacing: 1px; text-transform: uppercase; color: #e5484d; }
        .pj-other-loc { font-size: 0.85rem; color: #c4c4c4; }
        .pj-others-all { display: inline-block; margin-top: 26px; color: #e5484d; font-weight: 800; letter-spacing: 1px; font-size: 0.85rem; text-decoration: none; }
        @media (max-width: 900px) { .pj-others-grid { grid-template-columns: 1fr; } .pj-other { flex-direction: row; } .pj-other img { width: 130px; height: auto; min-height: 110px; } }

        .pj-alert { margin: 16px 0 0 0; padding: 12px 14px; background: rgba(189,30,36,0.08); border-left: 3px solid #bd1e24; color: #ddd; font-size: 0.8rem; line-height: 1.6; }
        .pj-note { color: #a0a0a0; font-size: 0.75rem; line-height: 1.7; margin-top: 30px; }

        .lb { position: fixed; inset: 0; background: rgba(0,0,0,0.95); z-index: 9999; display: flex; align-items: center; justify-content: center; }
        .lb img { max-width: 92vw; max-height: 82vh; object-fit: contain; }
        .lb-btn { position: absolute; top: 50%; transform: translateY(-50%); background: rgba(189,30,36,0.2); color: #fff; border: 1px solid #bd1e24; padding: 14px 18px; cursor: pointer; font-size: 1.1rem; }
        .lb-prev { left: 16px; } .lb-next { right: 16px; }
        .lb-close { position: absolute; top: 20px; right: 24px; color: #fff; font-size: 2rem; cursor: pointer; background: none; border: none; }
        .lb-count { position: absolute; bottom: 24px; color: #ccc; font-size: 0.9rem; }

        @media (max-width: 900px) {
          .pj-body { grid-template-columns: 1fr; }
        }
        @media (max-width: 768px) {
          .pj { margin: 50px auto; }
          .pj h1 { font-size: 1.9rem; }
          .pj-text { padding: 24px 20px; }
          .pj-gallery { grid-template-columns: 1fr; height: 280px; }
          .pj-side { display: grid; grid-template-columns: 1fr 1fr; grid-template-rows: 1fr; height: 120px; }
          .pj-gallery { height: auto; grid-template-rows: 260px auto; }
          .pj-gallery.single { grid-template-rows: 360px; }
        }
      `}} />

      <main className="pj">
        <span className="pj-badge">{isListing ? 'İlan' : 'KW Borsa Projesi'} · {project.type}</span>
        <h1>{project.title}</h1>
        <p className="pj-loc">{project.location}{project.price ? ` · ${project.price}` : ''}</p>

        <div className={`pj-gallery${images.length === 1 ? ' single' : ''}`}>
          <figure className="pj-fig" onClick={() => setOpenIndex(0)}>
            <img src={images[0].src} srcSet={images[0].src.endsWith('.jpg') ? `${kart(images[0].src)} 800w, ${images[0].src} 1600w` : undefined} sizes="(max-width: 768px) 100vw, 66vw" alt={images[0].caption || `${project.title} - ana görsel`} />
            {images[0].caption && <figcaption>{images[0].caption}</figcaption>}
          </figure>
          {images.length > 1 && <div className="pj-side">
            {images.slice(1, 3).map((img, i) => (
              <figure className="pj-fig" key={img.src} onClick={() => setOpenIndex(i + 1)}>
                <img src={kart(img.src)} alt={img.caption || `${project.title} - görsel ${i + 2}`} loading="lazy" />
                {img.caption && <figcaption>{img.caption}</figcaption>}
              </figure>
            ))}
          </div>}
        </div>

        <div className="pj-body">
          <div className="pj-text">
            {project.description.map((p, i) => <p key={i}>{p}</p>)}

            {project.distances && (
              <div className="pj-facts" style={{ marginTop: '30px' }}>
                <h2>ULAŞIM</h2>
                {project.distances.map((d) => (
                  <div className="pj-row" key={d.label}><span>{d.label}</span><span>{d.value}</span></div>
                ))}
              </div>
            )}
          </div>

          <aside>
            <div className="pj-facts">
              <h2>{isListing ? 'İLAN BİLGİLERİ' : 'PROJE BİLGİLERİ'}</h2>
              {project.facts.map((f) => (
                <div className="pj-row" key={f.label}><span>{f.label}</span><span>{f.value}</span></div>
              ))}
            </div>
            <p className="pj-alert">Fiyatlar değişebilir; güncel fiyat ve stok bilgisi için iletişime geçiniz. Görseller ve tanıtım videoları güncel olmayabilir.</p>
            <div className="pj-actions">
              <a href={whatsappUrl} target="_blank" rel="noreferrer" className="pj-wa">{isListing ? 'WHATSAPP İLE BİLGİ AL' : 'FİYAT VE SUNUM İSTE'}</a>
              {project.instagramUrl && (
                <a href={project.instagramUrl} target="_blank" rel="noreferrer" className="pj-ig">TANITIM VİDEOSUNU İZLE</a>
              )}
              <a href={shareUrl} target="_blank" rel="noreferrer" className="pj-share">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.6" y1="13.5" x2="15.4" y2="17.5"/><line x1="15.4" y1="6.5" x2="8.6" y2="10.5"/></svg>
                YAKININLA PAYLAŞ
              </a>
            </div>
            <p className="pj-note">
              {project.note || 'Bu proje Keller Williams Borsa ofisinin pazarlamasını yaptığı bir projedir. Bilgiler genel tanıtım amaçlıdır; güncel fiyat, pay durumu ve tapu detayları için iletişime geçiniz.'}
            </p>
          </aside>
        </div>

        {others.length > 0 && (
          <section className="pj-others">
            <h2>DİĞER PROJELER VE İLANLAR</h2>
            <div className="pj-others-grid">
              {others.map((o) => (
                <a key={o.slug} href={o.kind === 'ilan' ? `/portfolio/${o.slug}` : `/projects/${o.slug}`} className="pj-other">
                  <img src={kart(o.cover)} alt={o.title} loading="lazy" />
                  <div>
                    <span className="pj-other-type">{o.type}</span>
                    <b>{o.title}</b>
                    <span className="pj-other-loc">{o.location}</span>
                  </div>
                </a>
              ))}
            </div>
            <a href="/portfolio" className="pj-others-all">TÜM PORTFÖYÜ GÖR →</a>
          </section>
        )}
      </main>

      {openIndex !== null && (
        <div className="lb" onClick={() => setOpenIndex(null)}>
          <button className="lb-close" aria-label="Kapat" onClick={() => setOpenIndex(null)}>✕</button>
          {images.length > 1 && <button className="lb-btn lb-prev" aria-label="Önceki" onClick={(e) => { e.stopPropagation(); prev(); }}>←</button>}
          <img src={images[openIndex].src} alt={images[openIndex].caption || project.title} onClick={(e) => e.stopPropagation()} />
          {images[openIndex].caption && <span className="lb-cap">{images[openIndex].caption}</span>}
          {images.length > 1 && <button className="lb-btn lb-next" aria-label="Sonraki" onClick={(e) => { e.stopPropagation(); next(); }}>→</button>}
          <span className="lb-count">{openIndex + 1} / {images.length}</span>
        </div>
      )}
    </>
  );
}

