import { createClient } from "next-sanity";
import imageUrlBuilder from "@sanity/image-url";
import Head from 'next/head';
import projects, { listings } from '../data/projects';

const hiddenSlugs = listings.map((l) => l.legacySanitySlug).filter(Boolean);

const client = createClient({ 
  projectId: 'k8cd67dp', 
  dataset: "production", 
  apiVersion: "2023-01-01", 
  useCdn: false 
});
const builder = imageUrlBuilder(client);
const urlFor = (source) => builder.image(source);

export default function Portfolio({ properties }) {
  return (
    <>
      <Head>
        <title>Portföy ve Projeler | M. Onur Kılıç - Keller Williams</title>
        <meta name="description" content="M. Onur Kılıç'ın güncel ilanları ve Keller Williams Borsa ofisinin pazarladığı arsa ve konut projeleri." />
      </Head>

      <style dangerouslySetInnerHTML={{ __html: `
        .p-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: 40px; max-width: 1200px; margin: 0 auto 80px auto; padding: 0 20px; }
        .p-sec-title { max-width: 1200px; margin: 60px auto 30px auto; padding: 0 20px; color: #fff; font-size: 0.95rem; font-weight: 800; letter-spacing: 3px; border-left: 3px solid #bd1e24; padding-left: 14px; }
        .p-empty { max-width: 1200px; margin: 0 auto 60px auto; padding: 0 20px; color: #aaa; }
        .p-empty a { color: #bd1e24; font-weight: 700; }
        .p-card { background: #1a1a1a; border: 1px solid rgba(189, 30, 36, 0.15); text-decoration: none; transition: 0.4s; position: relative; overflow: hidden; }
        .p-card:hover { border-color: #bd1e24; transform: translateY(-10px); }
        .p-img { width: 100%; height: 250px; object-fit: cover; }
        .p-info { padding: 30px; }
        .p-tag { position: absolute; top: 20px; right: 20px; background: #bd1e24; color: #ffffff; padding: 5px 15px; font-weight: bold; font-size: 0.7rem; letter-spacing: 1px; text-transform: uppercase; }
        @media (max-width: 768px) { .p-grid { grid-template-columns: 1fr; } }
      `}} />

      <h1 style={{ textAlign: 'center', color: '#bd1e24', fontSize: '3rem', fontWeight: '800', margin: '120px 0 20px 0', letterSpacing: '5px' }}>PORTFÖY VE PROJELER</h1>
      <p style={{ textAlign: 'center', color: '#f8f8f8', marginBottom: '40px', letterSpacing: '1px', opacity: 0.8, fontWeight: '500' }}>Güncel ilanlarım ve Keller Williams Borsa ofisinin pazarladığı projeler.</p>

      <h2 className="p-sec-title">İLANLARIM</h2>
      {(properties && properties.length > 0) || listings.length > 0 ? (
        <div className="p-grid">
          {listings.map((item) => (
            <a href={`/portfolio/${item.slug}`} key={item.slug} className="p-card">
              <div className="p-tag">İNCELE</div>
              <img src={item.cover} className="p-img" alt={item.title} />
              <div className="p-info">
                <h3 style={{ color: '#fff', fontSize: '1.3rem', marginBottom: '10px', fontWeight: '700' }}>{item.title}</h3>
                <p style={{ color: '#ccc', fontSize: '0.9rem', lineHeight: '1.6', fontWeight: '500', margin: 0 }}>{item.location}</p>
                <p style={{ color: '#bd1e24', fontSize: '1rem', fontWeight: '800', margin: '8px 0 0 0' }}>{item.price}</p>
                <div style={{ marginTop: '20px', color: '#bd1e24', fontWeight: 'bold', fontSize: '0.8rem', letterSpacing: '1px' }}>DETAYLARI GÖR →</div>
              </div>
            </a>
          ))}
          {(properties || []).map((prop) => (
            <a href={`/portfolio/${prop.slug?.current}`} key={prop._id} className="p-card">
              <div className="p-tag">İNCELE</div>
              {prop.mainImage && <img src={urlFor(prop.mainImage).width(600).url()} className="p-img" alt={prop.title} />}
              <div className="p-info">
                <h3 style={{ color: '#fff', fontSize: '1.3rem', marginBottom: '10px', fontWeight: '700' }}>{prop.title}</h3>
                <p style={{ color: '#ccc', fontSize: '0.9rem', lineHeight: '1.6', fontWeight: '500', margin: 0 }}>{prop.location}</p>
                {prop.price && <p style={{ color: '#bd1e24', fontSize: '1rem', fontWeight: '800', margin: '8px 0 0 0' }}>{prop.price} {prop.currency}</p>}
                <div style={{ marginTop: '20px', color: '#bd1e24', fontWeight: 'bold', fontSize: '0.8rem', letterSpacing: '1px' }}>DETAYLARI GÖR →</div>
              </div>
            </a>
          ))}
        </div>
      ) : (
        <p className="p-empty">Şu an yayında ilan bulunmuyor. Aradığınız mülkü <a href="/contact">bana yazın</a>, sizin için bulalım.</p>
      )}

      {projects.length > 0 && (
        <>
          <h2 className="p-sec-title">KW BORSA PROJELERİ</h2>
          <div className="p-grid">
            {projects.map((project) => (
              <a href={`/projects/${project.slug}`} key={project.slug} className="p-card">
                <div className="p-tag">PROJE</div>
                <img src={project.cover} className="p-img" alt={project.title} />
                <div className="p-info">
                  <h3 style={{ color: '#fff', fontSize: '1.3rem', marginBottom: '10px', fontWeight: '700' }}>{project.title}</h3>
                  <p style={{ color: '#ccc', fontSize: '0.9rem', lineHeight: '1.6', fontWeight: '500', margin: 0 }}>{project.location}</p>
                  <p style={{ color: '#bd1e24', fontSize: '0.9rem', fontWeight: '800', margin: '8px 0 0 0' }}>{project.type}</p>
                  <div style={{ marginTop: '20px', color: '#bd1e24', fontWeight: 'bold', fontSize: '0.8rem', letterSpacing: '1px' }}>PROJEYİ İNCELE →</div>
                </div>
              </a>
            ))}
          </div>
        </>
      )}
    </>
  );
}

export async function getStaticProps() {
  const properties = await client.fetch(`*[_type == "property" && !(slug.current in $hidden)] | order(_createdAt desc)`, { hidden: hiddenSlugs });
  return { props: { properties }, revalidate: 10 };
}