import { useState } from 'react';
import Head from 'next/head';
import { waLink } from '../lib/whatsapp';

const SITE_URL = 'https://www.monurkilic.com';

export default function ProjectDetail({ project, kind = 'proje' }) {
  const [openIndex, setOpenIndex] = useState(null);
  const isListing = kind === 'ilan';
  const images = (project.gallery || [project.cover]).map((g) => (typeof g === 'string' ? { src: g } : g));
  const pagePath = isListing ? `/portfolio/${project.slug}` : `/projects/${project.slug}`;

  const whatsappMessage = isListing
    ? `Merhaba Onur Bey, web sitenizdeki "${project.title}" (${project.location}) ilanıyla ilgili bilgi almak istiyorum.`
    : `Merhaba Onur Bey, web sitenizdeki "${project.title}" (${project.location}) projesiyle ilgili fiyat ve sunum bilgisi almak istiyorum.`;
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
            <img src={images[0].src} alt={images[0].caption || `${project.title} - ana görsel`} />
            {images[0].caption && <figcaption>{images[0].caption}</figcaption>}
          </figure>
          {images.length > 1 && <div className="pj-side">
            {images.slice(1, 3).map((img, i) => (
              <figure className="pj-fig" key={img.src} onClick={() => setOpenIndex(i + 1)}>
                <img src={img.src} alt={img.caption || `${project.title} - görsel ${i + 2}`} />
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
            </div>
            <p className="pj-note">
              {project.note || 'Bu proje Keller Williams Borsa ofisinin pazarlamasını yaptığı bir projedir. Bilgiler genel tanıtım amaçlıdır; güncel fiyat, pay durumu ve tapu detayları için iletişime geçiniz.'}
            </p>
          </aside>
        </div>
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

