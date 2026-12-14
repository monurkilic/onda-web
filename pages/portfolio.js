import { useState } from 'react';
import { createClient } from "next-sanity";
import imageUrlBuilder from "@sanity/image-url";
import Head from 'next/head';
import projects, { listings } from '../data/projects';
import { kart } from '../components/Promo';

const hiddenSlugs = listings.map((l) => l.legacySanitySlug).filter(Boolean);

const client = createClient({
  projectId: 'k8cd67dp',
  dataset: "production",
  apiVersion: "2023-01-01",
  useCdn: false
});
const builder = imageUrlBuilder(client);
const urlFor = (source) => builder.image(source).auto('format').quality(75);

const FILTERS = [
  { key: 'tumu', label: 'Tümü' },
  { key: 'ankara', label: 'Ankara' },
  { key: 'arsa', label: 'Arsa ve Kooperatif' },
  { key: 'konut', label: 'Konut' },
  { key: 'yurtdisi', label: 'Yurt Dışı' },
];

// Sanity'deki eski ilan kategorilerini filtre etiketlerine çevirir
const sanityTags = (p) => {
  const t = [];
  if (p.category === 'land') t.push('arsa');
  if (p.category === 'lifestyle') t.push('konut');
  if ((p.location || '').toLocaleLowerCase('tr-TR').includes('ankara')) t.push('ankara');
  return t;
};

function Card({ href, img, title, location, type, price, badge, cta }) {
  return (
    <a href={href} className="p-card">
      <div className="p-tag">{badge}</div>
      {img && <img src={kart(img)} className="p-img" alt={title} loading="lazy" />}
      <div className="p-info">
        {type && <span className="p-type">{type}</span>}
        <h3 className="p-title">{title}</h3>
        <p className="p-loc">📍 {location}</p>
        <p className="p-price">{price || 'Fiyat için iletişime geçin'}</p>
        <div className="p-cta">{cta} →</div>
      </div>
    </a>
  );
}

export default function Portfolio({ properties }) {
  const [filter, setFilter] = useState('tumu');
  const match = (tags = []) => filter === 'tumu' || tags.includes(filter);

  const ilanlar = [
    ...listings.map((i) => ({ key: i.slug, tags: i.tags, href: `/portfolio/${i.slug}`, img: i.cover, title: i.title, location: i.location, type: i.type, price: i.price })),
    ...(properties || []).map((p) => ({ key: p._id, tags: sanityTags(p), href: `/portfolio/${p.slug?.current}`, img: p.mainImage ? urlFor(p.mainImage).width(700).url() : null, title: p.title, location: p.location, type: p.propertyType, price: p.price ? `${p.price} ${p.currency || ''}`.trim() : null })),
  ].filter((i) => match(i.tags));

  const projeler = projects
    .map((p) => ({ key: p.slug, tags: p.tags, href: `/projects/${p.slug}`, img: p.cover, title: p.title, location: p.location, type: p.type, price: p.price }))
    .filter((p) => match(p.tags));

  const count = (k) => k === 'tumu'
    ? listings.length + (properties || []).length + projects.length
    : [...listings, ...projects].filter((x) => (x.tags || []).includes(k)).length + (properties || []).filter((p) => sanityTags(p).includes(k)).length;

  return (
    <>
      <Head>
        <title>Portföy ve Projeler | M. Onur Kılıç</title>
        <meta name="description" content="M. Onur Kılıç'ın güncel ilanları ve Keller Williams Borsa ofisinin pazarladığı arsa, konut ve yurt dışı projeleri." />
      </Head>

      <style dangerouslySetInnerHTML={{ __html: `
        .p-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: 40px; max-width: 1200px; margin: 0 auto 70px auto; padding: 0 20px; }
        .p-sec-title { max-width: 1200px; margin: 50px auto 30px auto; padding: 0 20px; color: #fff; font-size: 0.95rem; font-weight: 800; letter-spacing: 3px; border-left: 3px solid #bd1e24; padding-left: 14px; }
        .p-empty { max-width: 1200px; margin: 0 auto 60px auto; padding: 0 20px; color: #bbb; }
        .p-empty a { color: #e5484d; font-weight: 700; }
        .p-card { background: #1a1a1a; border: 1px solid rgba(189, 30, 36, 0.15); text-decoration: none; transition: 0.4s; position: relative; overflow: hidden; display: flex; flex-direction: column; }
        .p-card:hover { border-color: #bd1e24; transform: translateY(-8px); }
        .p-img { width: 100%; height: 250px; object-fit: cover; }
        .p-info { padding: 26px 28px 28px; display: flex; flex-direction: column; flex: 1; }
        .p-tag { position: absolute; top: 20px; right: 20px; background: #bd1e24; color: #ffffff; padding: 5px 15px; font-weight: bold; font-size: 0.7rem; letter-spacing: 1px; text-transform: uppercase; }
        .p-type { align-self: flex-start; font-size: 0.7rem; font-weight: 800; letter-spacing: 1px; text-transform: uppercase; color: #fff; background: rgba(189,30,36,0.18); border: 1px solid rgba(189,30,36,0.45); padding: 4px 10px; margin-bottom: 14px; }
        .p-title { color: #fff; font-size: 1.3rem; margin: 0 0 10px 0; font-weight: 700; line-height: 1.35; }
        .p-loc { color: #d0d0d0; font-size: 0.92rem; line-height: 1.6; font-weight: 500; margin: 0; }
        .p-price { color: #fff; font-size: 1.1rem; font-weight: 900; margin: 10px 0 0 0; }
        .p-cta { margin-top: auto; padding-top: 20px; color: #e5484d; font-weight: 800; font-size: 0.8rem; letter-spacing: 1px; }

        .p-filters { display: flex; gap: 10px; justify-content: center; flex-wrap: wrap; max-width: 1200px; margin: 0 auto 10px auto; padding: 0 20px; }
        .p-filters button { background: #1a1a1a; color: #ddd; border: 1px solid rgba(255,255,255,0.15); padding: 10px 18px; border-radius: 999px; font-weight: 700; font-size: 0.85rem; cursor: pointer; transition: .2s; }
        .p-filters button:hover { border-color: #bd1e24; color: #fff; }
        .p-filters button.on { background: #bd1e24; border-color: #bd1e24; color: #fff; }
        .p-filters button small { opacity: .75; margin-left: 6px; font-weight: 600; }
        @media (max-width: 768px) {
          .p-grid { grid-template-columns: 1fr; }
          .p-filters { flex-wrap: nowrap; overflow-x: auto; justify-content: flex-start; padding-bottom: 6px; -webkit-overflow-scrolling: touch; }
          .p-filters button { flex: 0 0 auto; }
        }
      `}} />

      <h1 style={{ textAlign: 'center', color: '#e5484d', fontSize: 'clamp(1.8rem, 6vw, 3rem)', fontWeight: '800', margin: '120px 0 20px 0', letterSpacing: '4px', padding: '0 20px' }}>PORTFÖY VE PROJELER</h1>
      <p style={{ textAlign: 'center', color: '#e0e0e0', marginBottom: '30px', letterSpacing: '0.5px', fontWeight: '500', padding: '0 20px' }}>Güncel ilanlarım ve Keller Williams Borsa ofisinin pazarladığı projeler.</p>

      <div className="p-filters" role="tablist" aria-label="Portföy filtresi">
        {FILTERS.map((f) => (
          <button key={f.key} type="button" role="tab" aria-selected={filter === f.key} className={filter === f.key ? 'on' : ''} onClick={() => setFilter(f.key)}>
            {f.label}<small>{count(f.key)}</small>
          </button>
        ))}
      </div>

      {ilanlar.length > 0 && (
        <>
          <h2 className="p-sec-title">İLANLARIM</h2>
          <div className="p-grid">
            {ilanlar.map((i) => <Card key={i.key} {...i} badge="İLAN" cta="DETAYLARI GÖR" />)}
          </div>
        </>
      )}

      {projeler.length > 0 && (
        <>
          <h2 className="p-sec-title">KW BORSA PROJELERİ</h2>
          <div className="p-grid">
            {projeler.map((p) => <Card key={p.key} {...p} badge="PROJE" cta="PROJEYİ İNCELE" />)}
          </div>
        </>
      )}

      {ilanlar.length === 0 && projeler.length === 0 && (
        <p className="p-empty" style={{ textAlign: 'center', margin: '60px auto' }}>Bu kategoride şu an ilan yok. Aradığınız mülkü <a href="/contact">bana yazın</a>, sizin için bulalım.</p>
      )}
    </>
  );
}

export async function getStaticProps() {
  const properties = await client.fetch(`*[_type == "property" && !(slug.current in $hidden)] | order(_createdAt desc)`, { hidden: hiddenSlugs });
  return { props: { properties }, revalidate: 10 };
}
