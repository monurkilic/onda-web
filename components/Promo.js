// Bilgi sayfalarından (blog, hesaplayıcılar) projelere geçiş.
// WhatsApp butonu yok: okuyanı doğrudan mesaja değil, proje sayfasına götürür.
// Bağlantılar /git/<hedef>/<tür>/<kaynak> ara sayfasından geçer; Vercel Analytics'te
// requestPath kırılımıyla hangi sayfadan kaç kişinin projeye geçtiği görünür.
import projects from '../data/projects';

export const kart = (src) => (src && src.startsWith('/') && src.endsWith('.jpg') ? src.replace(/\.jpg$/, '-k.jpg') : src);

const HEDEF = (href) => (href === '/portfolio' ? 'portfoy' : href === '/valuation' ? 'degerleme' : href.replace('/projects/', ''));
const ic = (href, tur, kaynak) =>
  `/git/${HEDEF(href)}/${tur}/${String(kaynak || 'sayfa').split('/').map(encodeURIComponent).join('/')}`;

const ONE_CIKAN = ['ac-infinity', 'dalaman-2b'];

const CSS = `
.fp { margin: 48px 0 8px; }
.fp-h { color: #fff; font-size: 1.15rem; font-weight: 800; margin: 0 0 4px; }
.fp-sub { color: #999; font-size: 0.92rem; margin: 0 0 18px; line-height: 1.5; }
.fp-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 18px; }
.fp-card { display: flex; flex-direction: column; background: #111; border: 1px solid rgba(189,30,36,0.3); text-decoration: none; color: #fff; overflow: hidden; transition: border-color .25s, transform .25s; }
.fp-card:hover { border-color: #bd1e24; transform: translateY(-3px); }
.fp-card img { width: 100%; height: auto; aspect-ratio: 16 / 9; object-fit: cover; display: block; }
.fp-body { padding: 16px 18px 18px; display: flex; flex-direction: column; gap: 6px; flex: 1; }
.fp-body small { color: #e5484d; font-weight: 800; font-size: 0.72rem; letter-spacing: 1px; text-transform: uppercase; }
.fp-body b { font-size: 1.05rem; line-height: 1.3; }
.fp-body span { color: #aaa; font-size: 0.88rem; line-height: 1.5; }
.fp-body em { margin-top: auto; padding-top: 8px; color: #e5484d; font-style: normal; font-weight: 800; font-size: 0.78rem; letter-spacing: 1px; }
.fp-all { display: inline-block; margin-top: 14px; color: #e5484d; font-weight: 800; font-size: 0.82rem; letter-spacing: 1px; text-decoration: none; }
.ns { display: flex; gap: 14px; align-items: center; margin-top: 16px; padding: 14px 16px; background: #111; border: 1px solid rgba(189,30,36,0.35); border-left: 4px solid #bd1e24; text-decoration: none; color: #fff; transition: border-color .25s; }
.ns:hover { border-color: #bd1e24; }
.ns img { width: 84px; height: 64px; object-fit: cover; flex-shrink: 0; }
.ns div { display: flex; flex-direction: column; gap: 3px; min-width: 0; }
.ns small { color: #e5484d; font-weight: 800; font-size: 0.7rem; letter-spacing: 1px; text-transform: uppercase; }
.ns b { font-size: 0.98rem; line-height: 1.3; }
.ns span { color: #aaa; font-size: 0.85rem; line-height: 1.45; }

.blog-post-page .fp-h { color: #1a1a1a; }
.blog-post-page .fp-sub { color: #555; }
.blog-post-page .fp-all { color: #bd1e24; }
@media (max-width: 640px) { .fp-grid { grid-template-columns: 1fr; } .ns img { width: 70px; height: 56px; } }
`;

const KISA = {
  'ac-infinity': 'Yapracık’ta brüt 40 m² 1+1 daireler · Temmuz 2029 anahtar teslim',
  'dalaman-2b': 'Kocagöl manzaralı 2B parseller · Hisseli alımla 100 m²’den başlayan alanlar',
};

export function FeaturedProjects({ kaynak, title = 'Güncel projeler', sub = 'Satıştaki projelerden ikisi; detaylar, görseller ve konum bilgisi proje sayfalarında.' }) {
  const list = ONE_CIKAN.map((s) => projects.find((p) => p.slug === s)).filter(Boolean);
  if (!list.length) return null;
  return (
    <section className="fp" aria-label="Güncel projeler">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <p className="fp-h">{title}</p>
      <p className="fp-sub">{sub}</p>
      <div className="fp-grid">
        {list.map((p) => (
          <a key={p.slug} href={ic(`/projects/${p.slug}`, 'serit', kaynak)} className="fp-card">
            <img src={kart(p.cover)} alt={p.title} loading="lazy" width="800" height="450" />
            <div className="fp-body">
              <small>{p.location}</small>
              <b>{p.title}</b>
              <span>{KISA[p.slug] || p.type}</span>
              <em>PROJEYİ İNCELE →</em>
            </div>
          </a>
        ))}
      </div>
      <a href={ic('/portfolio', 'serit', kaynak)} className="fp-all">TÜM PORTFÖYÜ GÖR →</a>
    </section>
  );
}

// Hesaplama sonucunun hemen altında, sonuca uygun tek bir sonraki adım.
export function NextStep({ kaynak, href, img, label, title, text }) {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <a href={ic(href, 'oneri', kaynak)} className="ns">
        {img && <img src={kart(img)} alt="" loading="lazy" />}
        <div>
          <small>{label}</small>
          <b>{title}</b>
          <span>{text}</span>
        </div>
      </a>
    </>
  );
}
