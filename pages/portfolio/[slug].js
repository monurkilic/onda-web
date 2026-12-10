import { useState } from 'react';
import { createClient } from "next-sanity";
import imageUrlBuilder from "@sanity/image-url";
import Head from 'next/head';
import { waLink } from '../../lib/whatsapp';
import { PortableText } from '@portabletext/react';
import ProjectDetail from '../../components/ProjectDetail';
import { listings } from '../../data/projects';

const client = createClient({
  projectId: 'k8cd67dp',
  dataset: "production",
  apiVersion: "2023-01-01",
  useCdn: false
});

const builder = imageUrlBuilder(client);
const urlFor = (source) => (source ? builder.image(source).auto('format').quality(75) : null);

// Kategorilerin web sitesindeki şık Türkçe karşılıkları
const categoryLabels = {
  lifestyle: '🏖️ Yaşam & Yazlık',
  land: '🚜 Toprak & Arsa Yatırımı',
  project: '🏢 Kurumsal & Proje Pazarlama'
};

export default function PropertyPage({ property, listing }) {
  if (listing) return <ProjectDetail project={listing} kind="ilan" />;
  return <PropertyDetail property={property} />;
}

function PropertyDetail({ property }) {
  const [isOpen, setIsOpen] = useState(false);
  const [photoIndex, setPhotoIndex] = useState(0);

  if (!property) return <div style={{ color: '#fff', textAlign: 'center', padding: '100px' }}>Yükleniyor...</div>;

  const images = [property.mainImage, ...(property.gallery || [])].filter(Boolean);

  const nextPhoto = () => setPhotoIndex((prev) => (prev + 1) % images.length);
  const prevPhoto = () => setPhotoIndex((prev) => (prev - 1 + images.length) % images.length);

  // Akıllı WhatsApp Mesaj Kurgusu
  const whatsappMessage = `Merhaba Onur Bey, web sitenizdeki "${property.title} (${property.location})" ilanınızla ilgili detaylı bilgi ve yatırım analizlerini almak istiyorum.`;
  const whatsappUrl = waLink('ilan/sanity', whatsappMessage);

  // Paylaşım önizlemesi (WhatsApp, Instagram DM, Facebook)
  const shareDescription = [property.location, property.price && `${property.price} ${property.currency || ''}`.trim(), property.rooms, property.area && `${property.area} m²`]
    .filter(Boolean)
    .join(' · ');
  const shareImage = images[0] ? builder.image(images[0]).width(1200).height(630).fit('crop').url() : null;

  return (
    <>
      <Head>
        <title>{`${property.title} | M. Onur Kılıç`}</title>
        <meta name="description" content={shareDescription} />
        <meta property="og:title" content={`${property.title} | M. Onur Kılıç`} />
        <meta property="og:description" content={shareDescription} />
        <meta key="og:type" property="og:type" content="website" />
        {shareImage && <meta key="og:image" property="og:image" content={shareImage} />}
        {shareImage && <meta property="og:image:width" content="1200" />}
        {shareImage && <meta property="og:image:height" content="630" />}
      </Head>

      <style dangerouslySetInnerHTML={{ __html: `
        .container { max-width: 1100px; margin: 120px auto; padding: 0 20px; font-family: 'Inter', sans-serif; color: #fff; }
        
        /* Premium Galeri Dizaynı */
        .gallery-window { display: grid; grid-template-columns: 2fr 1fr; gap: 10px; height: 500px; margin-bottom: 40px; border-radius: 8px; overflow: hidden; }
        .main-feat { width: 100%; height: 100%; object-fit: cover; cursor: pointer; transition: 0.3s; }
        .side-grid { display: grid; grid-template-rows: 1fr 1fr; gap: 10px; }
        .side-img { width: 100%; height: 245px; object-fit: cover; cursor: pointer; transition: 0.3s; }
        .main-feat:hover, .side-img:hover { filter: brightness(0.8); }

        /* Lightbox (Fotoğraf Büyütme) */
        .lightbox { position: fixed; inset: 0; background: rgba(0,0,0,0.95); z-index: 9999; display: flex; align-items: center; justify-content: center; }
        .lightbox-content { position: relative; width: 90%; height: 80vh; display: flex; align-items: center; justify-content: center; }
        .lightbox-img { max-width: 100%; max-height: 100%; object-fit: contain; }
        .close-btn { position: absolute; top: -50px; right: 0; color: #fff; font-size: 2rem; cursor: pointer; }
        .nav-btn { position: absolute; top: 50%; transform: translateY(-50%); background: rgba(189,30,36,0.15); color: #e5484d; border: 1px solid #bd1e24; padding: 15px; cursor: pointer; transition: 0.3s; }
        .nav-btn:hover { background: #bd1e24; color: #fff; }
        .prev-btn { left: -60px; }
        .next-btn { right: -60px; }

        /* Bilgi Alanları - KW Siyahı ve Kırmızısı */
        .spec-bar { display: flex; justify-content: space-between; background: #1a1a1a; padding: 30px; border: 1px solid rgba(189,30,36,0.2); margin-bottom: 40px; }
        .spec-item { text-align: center; }
        .spec-label { display: block; color: #a8a8a8; font-size: 0.7rem; letter-spacing: 2px; margin-bottom: 5px; }
        .spec-val { color: #e5484d; font-size: 1.1rem; font-weight: bold; }

        /* Rasyonel Pazar Analizi Raporu */
        .report-box { background: #1a1a1a; color: #ffffff; padding: 50px; border-left: 10px solid #bd1e24; border: 1px solid rgba(189,30,36,0.15); margin-bottom: 60px; }
        .report-title { font-size: 1.5rem; font-weight: 800; border-bottom: 2px solid #bd1e24; color: #e5484d; display: inline-block; margin-bottom: 30px; letter-spacing: 1px; }

        /* Harita Bölümü */
        .map-wrapper { width: 100%; height: 400px; border: 1px solid rgba(189,30,36,0.25); margin-bottom: 40px; overflow: hidden; border-radius: 4px; }
        .map-frame { width: 100%; height: 100%; border: 0; filter: grayscale(1) invert(0.9); }

        .wa-footer-btn { display: block; background: #25D366; color: #fff; padding: 25px; text-align: center; text-decoration: none; font-weight: bold; font-size: 1rem; border-radius: 4px; letter-spacing: 1px; transition: 0.3s; }
        .wa-footer-btn:hover { background: #128c7e; transform: scale(1.02); }

        @media (max-width: 768px) {
          .gallery-window { grid-template-columns: 1fr; height: auto; }
          .side-grid { display: none; }
          .spec-bar { flex-wrap: wrap; gap: 20px; }
          .spec-item { width: 45%; }
          .nav-btn { padding: 10px; }
          .prev-btn { left: 0; }
          .next-btn { right: 0; }
        }
      `}} />

      <main className="container">
        <h1 style={{ fontSize: '2.5rem', fontWeight: '800', marginBottom: '10px' }}>{property.title}</h1>
        <p style={{ color: '#e5484d', letterSpacing: '2px', marginBottom: '15px', fontWeight: '600' }}>{property.location}</p>

        {/* Ziyaretçilerin Göreceği Şık Kategori Rozeti */}
        {property.category && (
          <div style={{ marginBottom: '30px' }}>
            <span style={{
              display: 'inline-block',
              background: 'rgba(189,30,36,0.15)',
              color: '#e5484d',
              border: '1px solid #bd1e24',
              padding: '6px 14px',
              fontSize: '0.75rem',
              fontWeight: '800',
              letterSpacing: '1px',
              borderRadius: '20px',
              textTransform: 'uppercase'
            }}>
              {categoryLabels[property.category]}
            </span>
          </div>
        )}

        {/* Galeri Vitrini */}
        <div className="gallery-window">
          <img src={urlFor(images[0]).width(1600).url()} className="main-feat" onClick={() => { setPhotoIndex(0); setIsOpen(true); }} />
          <div className="side-grid">
            {images.slice(1, 3).map((img, i) => (
              <img key={i} src={urlFor(img).width(800).url()} loading="lazy" className="side-img" onClick={() => { setPhotoIndex(i + 1); setIsOpen(true); }} />
            ))}
          </div>
        </div>
        <p style={{ textAlign: 'right', fontSize: '0.8rem', color: '#a8a8a8', cursor: 'pointer' }} onClick={() => setIsOpen(true)}>+ Tüm Fotoğrafları Gör</p>

        {/* Teknik Bilgi Çubuğu */}
        <div className="spec-bar">
          <div className="spec-item"><span className="spec-label">FİYAT</span><span className="spec-val">{property.price} {property.currency}</span></div>
          <div className="spec-item"><span className="spec-label">TİP</span><span className="spec-val" style={{textTransform:'uppercase'}}>{property.propertyType}</span></div>
          <div className="spec-item"><span className="spec-label">NET ALAN</span><span className="spec-val">{property.area} m²</span></div>
          <div className="spec-item"><span className="spec-label">ODA</span><span className="spec-val">{property.rooms}</span></div>
        </div>

        {/* Rasyonel Analiz Bloğu */}
        {property.analysis && (
          <section className="report-box">
            <h2 className="report-title">RASYONEL PAZAR ANALİZİ</h2>
            <PortableText value={property.analysis} />
          </section>
        )}

        {/* Harita (yalnızca konum girilmişse) */}
        {property.googleMapsUrl && (
          <div className="map-wrapper">
            <iframe
              src={property.googleMapsUrl}
              className="map-frame"
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        )}

        <a href={whatsappUrl} target="_blank" rel="noreferrer" className="wa-footer-btn">
          WHATSAPP İLE BİLGİ AL (+90 541 640 69 09)
        </a>
      </main>

      {/* Fotoğraf Geçişli Pencere (Lightbox) */}
      {isOpen && (
        <div className="lightbox">
          <div className="lightbox-content">
            <span className="close-btn" onClick={() => setIsOpen(false)}>✕</span>
            <button className="nav-btn prev-btn" onClick={prevPhoto}>←</button>
            <img src={urlFor(images[photoIndex]).width(2000).url()} className="lightbox-img" />
            <button className="nav-btn next-btn" onClick={nextPhoto}>→</button>
            <p style={{ position: 'absolute', bottom: '-40px', color: '#fff' }}>{photoIndex + 1} / {images.length}</p>
          </div>
        </div>
      )}
    </>
  );
}

export async function getServerSideProps({ params }) {
  const { slug } = params;

  const listing = listings.find((l) => l.slug === slug);
  if (listing) return { props: { listing } };

  const moved = listings.find((l) => l.legacySanitySlug === slug);
  if (moved) return { redirect: { destination: `/portfolio/${moved.slug}`, permanent: true } };

  // Sorgunun en sonuna 'category' alanı eklendi
  const property = await client.fetch(`*[_type == "property" && slug.current == $slug][0]{
    title, location, price, currency, propertyType, area, rooms, mainImage, gallery, analysis, googleMapsUrl, category
  }`, { slug });
  if (!property) return { notFound: true };
  return { props: { property } };
}
