import { useEffect } from 'react';
import { createClient } from "next-sanity";
import imageUrlBuilder from "@sanity/image-url";
import Head from 'next/head';
import { PERSON_JSONLD, WEBSITE_JSONLD } from '../lib/jsonld';
import { waLink } from '../lib/whatsapp';
import projects, { listings } from '../data/projects';
import { KIRA_ORANI } from '../data/kira';

const hiddenSlugs = listings.map((l) => l.legacySanitySlug).filter(Boolean);

// Sanity kurulumu (useCdn düzeltilmiş hali)
const client = createClient({ projectId: 'k8cd67dp', dataset: "production", apiVersion: "2023-01-01", useCdn: false });
const builder = imageUrlBuilder(client);
const urlFor = (source) => builder.image(source).auto('format').quality(75);

const WA_GENERAL = waLink('anasayfa', 'Merhaba Onur Bey, web sitenizden ulaşıyorum.');

const DOORS = [
  { href: '/valuation', kicker: 'SATIŞ', title: 'Mülkümü satmak istiyorum', text: 'Mülkünüzün bilgilerini paylaşın, piyasa verisiyle ücretsiz değerleme ve satış planı hazırlayayım.', cta: 'Ücretsiz değerleme iste' },
  { href: '/portfolio', kicker: 'YATIRIM', title: 'Yatırım arıyorum', text: 'Ankara’daki ilanlarım ve Keller Williams Borsa’nın yurt içi ve yurt dışı projeleri tek sayfada.', cta: 'Portföyü incele' },
  { href: '/tools', kicker: 'HESAP', title: 'Hesaplamak istiyorum', text: 'Satış masrafı, konut kredisi taksiti ve net kira getirisi: alım-satım kararından önce rakamları görün.', cta: 'Hesaplayıcıları aç' },
  { href: '/kira-artis-hesaplama', kicker: 'KİRA', title: 'Kiram ne kadar artacak?', text: 'Bu ay kira sözleşmesi yenilenenler için yasal artış üst sınırını ve yeni kirayı saniyeler içinde görün.', cta: 'Kira artışını hesapla' },
];



const TRUST = ['Keller Williams Borsa', 'MYK Seviye 5 belgeli', 'Beytepe ve Oran (One Tower) ofisleri', 'Yurt içi ve yurt dışı projeler'];

export default function Home({ posts, igPosts, properties }) {

  // Animasyonlu Scroll Reveal (Aşağı kaydırdıkça zarifçe beliren bölümler)
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, { threshold: 0.15 }); // Bölümün %15'i göründüğü an animasyon tetiklenir

    const elements = document.querySelectorAll('.reveal-sec');
    elements.forEach(el => observer.observe(el));

    return () => {
      elements.forEach(el => observer.unobserve(el));
    };
  }, [properties, posts, igPosts]); // Dinamik veriler yüklendiğinde observer'ı güncel tutar

  return (
    <>
      <Head>
        <title>M. Onur Kılıç | Keller Williams Borsa · Gayrimenkul ve Yatırım</title>
        <meta name="description" content="Mülkünü doğru fiyata sat, doğru yatırımı bul. M. Onur Kılıç ile arsa, konut ve Keller Williams Borsa’nın yurt içi/yurt dışı yatırım projeleri." />
        
        {/* WhatsApp, Facebook ve Sosyal Medya Ön İzleme (Open Graph) Ayarları */}
        <meta property="og:title" content="M. Onur Kılıç | Keller Williams Borsa · Gayrimenkul ve Yatırım" />
        <meta property="og:description" content="Mülkünü doğru fiyata sat, doğru yatırımı bul. M. Onur Kılıç ile arsa, konut ve Keller Williams Borsa’nın yurt içi/yurt dışı yatırım projeleri." />
        <meta property="og:url" content="https://www.monurkilic.com" />
        <meta key="og:type" property="og:type" content="website" />
        
        <meta key="og:image" property="og:image" content="https://www.monurkilic.com/paylasim-onur-kilic.jpg" />
        <meta property="og:image:type" content="image/jpeg" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(PERSON_JSONLD) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(WEBSITE_JSONLD) }} />
      </Head>

      <style dangerouslySetInnerHTML={{ __html: `
        body { background: #111111; color: #fff; font-family: 'Inter', sans-serif; margin: 0; -webkit-font-smoothing: antialiased; }

        .rate-band { display: flex; align-items: center; justify-content: center; gap: 14px; flex-wrap: wrap; background: #1a1a1a; border-bottom: 1px solid rgba(189,30,36,0.35); color: #fff; text-decoration: none; padding: 11px 16px; font-size: 0.9rem; font-weight: 600; transition: background .25s; }
        .rate-band:hover { background: #222; }
        .rate-band b { color: #fff; font-weight: 900; }
        .rate-band-k { background: #bd1e24; color: #fff; font-size: 0.65rem; font-weight: 800; letter-spacing: 1.5px; padding: 4px 8px; border-radius: 2px; }
        .rate-band em { font-style: normal; color: #e5484d; font-weight: 800; }
        @media (max-width: 600px) { .rate-band { font-size: 0.8rem; gap: 8px; padding: 9px 12px; } }

        .kw-style-title {
          color: #e5484d !important;
          font-weight: 800 !important;
          letter-spacing: 4px !important;
          text-transform: uppercase;
          text-align: center;
        }

        /* Premium Scroll Reveal Alt Yapısı */
        .reveal-sec {
          opacity: 0;
          transform: translateY(40px);
          transition: opacity 1.2s cubic-bezier(0.25, 1, 0.5, 1), transform 1.2s cubic-bezier(0.25, 1, 0.5, 1);
        }
        .reveal-sec.visible {
          opacity: 1;
          transform: translateY(0);
        }

        /* Hero */
        @keyframes fadeUp { 0% { opacity: 0; transform: translateY(24px); } 100% { opacity: 1; transform: translateY(0); } }
        .hero-container { position: relative; min-height: 78vh; width: 100%; display: flex; align-items: center; justify-content: center; overflow: hidden; background-size: cover; background-position: center; }
        .hero-overlay { position: absolute; inset: 0; background: linear-gradient(180deg, rgba(17,17,17,0.55) 0%, rgba(17,17,17,0.8) 100%); z-index: 2; }
        .hero-content { position: relative; z-index: 3; padding: 80px 20px; text-align: center; max-width: 900px; animation: fadeUp 1.2s cubic-bezier(0.25, 1, 0.5, 1) both; }
        .hero-eyebrow { color: #e5484d; font-weight: 800; letter-spacing: 3px; font-size: 0.8rem; text-transform: uppercase; margin: 0 0 22px 0; }
        .hero-t { font-size: 3.4rem; font-weight: 800; line-height: 1.15; margin: 0 0 22px 0; color: #fff; letter-spacing: -0.5px; }
        .hero-sub { color: #ddd; font-size: 1.15rem; line-height: 1.7; font-weight: 500; margin: 0 auto 36px auto; max-width: 640px; }
        .hero-actions { display: flex; gap: 14px; justify-content: center; flex-wrap: wrap; }
        .hero-btn { padding: 17px 34px; border-radius: 4px; text-decoration: none; font-weight: 800; font-size: 0.95rem; letter-spacing: 0.5px; transition: transform 0.3s, background 0.3s, color 0.3s; }
        .hero-btn.primary { background: #bd1e24; color: #fff; }
        .hero-btn.primary:hover { transform: translateY(-2px); }
        .hero-btn.ghost { border: 1px solid #fff; color: #fff; }
        .hero-btn.ghost:hover { background: #fff; color: #111; }

        /* Güven şeridi */
        .trust-strip { display: flex; justify-content: center; flex-wrap: wrap; gap: 10px 34px; padding: 22px 20px; background: #161616; border-bottom: 1px solid rgba(189,30,36,0.12); }
        .trust-strip span { color: #bbb; font-size: 0.85rem; font-weight: 600; position: relative; }
        .trust-strip span::before { content: '✓'; color: #e5484d; margin-right: 8px; font-weight: 900; }

        /* 3 kapı */
        .doors { display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; max-width: 1200px; margin: 90px auto; padding: 0 20px; }
        .door { display: flex; flex-direction: column; background: #1a1a1a; border: 1px solid rgba(189,30,36,0.15); border-radius: 4px; padding: 34px 30px; text-decoration: none; transition: border-color 0.4s, transform 0.4s; }
        .door:hover { border-color: #bd1e24; transform: translateY(-5px); }
        .door-kicker { color: #e5484d; font-size: 0.72rem; font-weight: 800; letter-spacing: 3px; margin-bottom: 14px; }
        .door-title { color: #fff; font-size: 1.35rem; font-weight: 800; margin: 0 0 12px 0; line-height: 1.3; }
        .door-text { color: #bbb; font-size: 0.95rem; line-height: 1.7; margin: 0 0 24px 0; flex: 1; }
        .door-cta { color: #e5484d; font-weight: 800; font-size: 0.9rem; }

        .profile-actions { display: flex; gap: 12px; flex-wrap: wrap; }
        .view-all-btn.solid { background: #25D366; border-color: #25D366; color: #fff; }
        .view-all-btn.solid:hover { background: #1ebe5b; }

        /* Kişisel Profil Bölümü */
        .profile-section { display: grid; grid-template-columns: 1fr 1.2fr; gap: 60px; align-items: center; margin: 120px auto; padding: 0 20px; max-width: 1200px; }
        .profile-img-box { width: 100%; height: 500px; overflow: hidden; border: 1px solid rgba(189,30,36,0.15); border-radius: 4px; background: #1a1a1a; position: relative; }
        .profile-img { width: 100%; height: 100%; object-fit: cover; transition: transform 1s cubic-bezier(0.25, 1, 0.5, 1); }
        .profile-img-box:hover .profile-img { transform: scale(1.04); }
        .profile-content { text-align: left; }
        .profile-content h2 { color: #fff; font-size: 2.2rem; font-weight: 800; margin-bottom: 25px; }
        .profile-content p { color: #ccc; font-size: 1.1rem; line-height: 1.8; font-weight: 500; margin-bottom: 30px; }

        /* Ortak Kart Yapıları ve Sinematik Hover */
        .window-section { margin: 120px auto; padding: 0 20px; max-width: 1200px; text-align: center; }
        .window-grid { display: flex; flex-wrap: wrap; justify-content: center; gap: 24px; }
        
        .window-card { 
          width: 300px; 
          background: #1a1a1a; 
          border: 1px solid rgba(189,30,36,0.1); 
          transition: border-color 0.6s cubic-bezier(0.25, 1, 0.5, 1), transform 0.6s cubic-bezier(0.25, 1, 0.5, 1), box-shadow 0.6s cubic-bezier(0.25, 1, 0.5, 1); 
          display: flex; 
          flex-direction: column; 
          text-decoration: none;
          overflow: hidden;
          border-radius: 4px;
        }
        .window-card:hover { 
          border-color: rgba(189,30,36,0.4); 
          transform: translateY(-5px); 
          box-shadow: 0 15px 35px rgba(0, 0, 0, 0.6);
        }
        
        .window-media { width: 100%; background: #000; display: flex; align-items: center; justify-content: center; overflow: hidden; position: relative; }
        
        .window-media img, .window-media video { 
          width: 100%; 
          height: 100%; 
          object-fit: cover; 
          display: block; 
          transition: transform 0.8s cubic-bezier(0.25, 1, 0.5, 1);
        }
        /* İlanın üzerine gelindiğinde resmi kendi içinde yavaşça büyütür */
        .window-card:hover .window-media img, .window-card:hover .window-media video { 
          transform: scale(1.06); 
        }
        
        .window-info { padding: 20px; text-align: left; }
        .ig-play { position: absolute; top: 12px; right: 12px; z-index: 2; background: rgba(0,0,0,0.55); color: #fff; width: 34px; height: 34px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 0.8rem; }
        .project-badge { position: absolute; top: 12px; left: 12px; z-index: 2; background: #bd1e24; color: #fff; font-size: 0.65rem; font-weight: 800; letter-spacing: 1px; padding: 5px 10px; border-radius: 2px; }
        .window-card-title { color: #fff; font-size: 0.95rem; font-weight: 800; letter-spacing: 1px; text-transform: uppercase; margin-bottom: 8px; transition: color 0.3s ease; line-height: 1.4; }
        .window-card:hover .window-card-title { color: #e5484d; }
        .window-card-meta { color: #fff; font-size: 0.8rem; font-weight: 600; margin-bottom: 5px; opacity: 0.8; }
        
        .view-all-btn { 
          display: inline-block; 
          margin-top: 50px; 
          padding: 15px 40px; 
          border: 1px solid #bd1e24; 
          color: #e5484d; 
          text-decoration: none; 
          font-weight: 800; 
          letter-spacing: 3px; 
          font-size: 0.8rem; 
          transition: background 0.4s cubic-bezier(0.25, 1, 0.5, 1), color 0.4s cubic-bezier(0.25, 1, 0.5, 1), transform 0.4s cubic-bezier(0.25, 1, 0.5, 1); 
          border-radius: 4px;
        }
        .view-all-btn:hover { background: #bd1e24; color: #fff; transform: scale(1.02); }


        @media (max-width: 1100px) { .doors { grid-template-columns: repeat(2, 1fr); max-width: 900px; } }
        @media (max-width: 768px) { 
          .profile-section { grid-template-columns: 1fr; gap: 30px; margin: 60px auto; }
          .profile-img-box { height: 350px; }
          .profile-content { text-align: center; }
          .profile-content h2 { font-size: 1.8rem; }
          .window-card { width: 100%; } 
          .window-info { padding: 20px; }
          .hero-t { font-size: 2.1rem; }
          .hero-sub { font-size: 1rem; }
          .hero-container { min-height: 70vh; }
          .doors { grid-template-columns: 1fr; margin: 50px auto; }
        }
      `}} />

      {/* HERO */}
      <a href="/kira-artis-hesaplama" className="rate-band">
        <span className="rate-band-k">GÜNCEL</span>
        <span>{KIRA_ORANI.ay} kira artış oranı <b>%{KIRA_ORANI.oran.toLocaleString('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</b></span>
        <em>Hesapla →</em>
      </a>

      <section className="hero-container" style={{ backgroundImage: 'url(/hero1.jpg)' }}>
        <div className="hero-overlay" />
        <div className="hero-content">
          <p className="hero-eyebrow">M. Onur Kılıç · <span lang="en">Keller Williams</span> Borsa</p>
          <h1 className="hero-t">Mülkünü doğru fiyata sat,<br />doğru yatırımı bul.</h1>
          <p className="hero-sub">Arsa, konut ve yurt içi / yurt dışı yatırım projelerinde şeffaf bilgi, hesaba dayalı karar.</p>
          <div className="hero-actions">
            <a href="/portfolio" className="hero-btn primary">Portföyü incele</a>
            <a href={WA_GENERAL} target="_blank" rel="noreferrer" className="hero-btn ghost">WhatsApp’tan yaz</a>
          </div>
        </div>
      </section>

      {/* GÜVEN ŞERİDİ */}
      <div className="trust-strip">
        {TRUST.map((t) => <span key={t}>{t}</span>)}
      </div>

      {/* 3 KAPI */}
      <section className="doors reveal-sec">
        {DOORS.map((d) => (
          <a key={d.href} href={d.href} className="door">
            <span className="door-kicker">{d.kicker}</span>
            <h2 className="door-title">{d.title}</h2>
            <p className="door-text">{d.text}</p>
            <span className="door-cta">{d.cta} →</span>
          </a>
        ))}
      </section>

      {/* PORTFÖY VE PROJELER */}
      {((properties && properties.length > 0) || listings.length > 0 || projects.length > 0) && (
        <section className="window-section reveal-sec" style={{ borderTop: '1px solid rgba(189,30,36,0.1)', paddingTop: '100px' }}>
          <h3 className="kw-style-title" style={{ fontSize: '1.6rem', marginBottom: '40px' }}>PORTFÖY VE PROJELER</h3>
          <div className="window-grid">
            {listings.map((item) => (
              <a key={item.slug} href={`/portfolio/${item.slug}`} className="window-card">
                <div className="window-media" style={{ height: '220px' }}>
                  <img src={item.cover} alt={item.title} />
                </div>
                <div className="window-info">
                  <h4 className="window-card-title">{item.title}</h4>
                  <p className="window-card-meta">{item.location}</p>
                  <p className="window-card-meta" style={{color: '#e5484d', fontWeight: '800'}}>{item.price}</p>
                </div>
              </a>
            ))}
            {(properties || []).slice(0, 3).map((prop) => (
              <a key={prop._id} href={`/portfolio/${prop.slug.current}`} className="window-card">
                <div className="window-media" style={{ height: '220px' }}>
                  <img src={urlFor(prop.mainImage).width(600).url()} alt={prop.title} loading="lazy" />
                </div>
                <div className="window-info">
                  <h4 className="window-card-title">{prop.title}</h4>
                  <p className="window-card-meta">{prop.location}</p>
                  <p className="window-card-meta" style={{color: '#e5484d', fontWeight: '800'}}>{prop.price} {prop.currency}</p>
                </div>
              </a>
            ))}
            {projects.slice(0, 5).map((project) => (
              <a key={project.slug} href={`/projects/${project.slug}`} className="window-card">
                <div className="window-media" style={{ height: '220px' }}>
                  <span className="project-badge">KW BORSA PROJESİ</span>
                  <img src={project.cover} alt={project.title} />
                </div>
                <div className="window-info">
                  <h4 className="window-card-title">{project.title}</h4>
                  <p className="window-card-meta">{project.location}</p>
                  <p className="window-card-meta" style={{color: '#e5484d', fontWeight: '800'}}>{project.type}</p>
                </div>
              </a>
            ))}
          </div>
          <a href="/portfolio" className="view-all-btn">TÜMÜNÜ İNCELE</a>
        </section>
      )}

      {/* BEN KİMİM */}
      <section className="profile-section reveal-sec">
        <div className="profile-img-box">
          <img src="/onur-kilic.jpg" className="profile-img" alt="M. Onur Kılıç" onError={(e) => { e.target.src = "/hero1.jpg"; }} />
        </div>
        <div className="profile-content">
          <h2>Merhaba, ben Onur</h2>
          <p>
            Keller Williams Borsa ekibinde yer alıyorum ve MYK Seviye 5 Sorumlu Emlak Danışmanı belgesine sahibim. Pazarlama ve insan kaynakları geçmişimi gayrimenkule taşıdım:
            mülkünüzü doğru fiyatla ve doğru anlatımla doğru kişiye ulaştırmayı, yatırımda ise kararı tahminle değil hesapla vermeyi önemsiyorum.
          </p>
          <div className="profile-actions">
            <a href="/about" className="view-all-btn" style={{ marginTop: 0 }}>Hakkımda</a>
            <a href={WA_GENERAL} target="_blank" rel="noreferrer" className="view-all-btn solid" style={{ marginTop: 0 }}>WhatsApp’tan yaz</a>
          </div>
        </div>
      </section>

      {/* INSTAGRAM FEED */}
      {igPosts && igPosts.length > 0 && (
        <section className="window-section reveal-sec" style={{ borderTop: '1px solid rgba(189,30,36,0.1)', paddingTop: '100px' }}>
          <h3 className="kw-style-title" style={{ fontSize: '1.4rem', marginBottom: '40px' }}>INSTAGRAM’DA NELER PAYLAŞIYORUM</h3>
          <div className="window-grid">
            {igPosts.slice(0, 3).map((post) => (
              <a key={post.id} href={post.permalink} target="_blank" rel="noreferrer" className="window-card">
                <div className="window-media" style={{aspectRatio: '1/1', height: '300px'}}>
                  <img src={post.image} alt={post.caption ? post.caption.slice(0, 80) : 'M. Onur Kılıç Instagram paylaşımı'} loading="lazy" />
                  {post.isVideo && <span className="ig-play" aria-hidden="true">▶</span>}
                </div>
                <div className="window-info">
                  <p style={{ color: '#ccc', fontSize: '0.75rem', lineHeight: '1.5', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden', margin: 0, fontWeight: '500' }}>
                    {post.caption || "Gayrimenkul yatırım süreçlerinde profesyonel analizler..."}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </section>
      )}

      {/* PERSPEKTİF & GÜNDEM */}
      {posts && posts.length > 0 && (
        <section className="window-section reveal-sec" style={{ borderTop: '1px solid rgba(189,30,36,0.1)', paddingTop: '100px', marginBottom: '120px' }}>
          <h3 className="kw-style-title" style={{ fontSize: '1.5rem', marginBottom: '40px' }}>YAZILAR</h3>
          <div className="window-grid">
            {posts.slice(0, 3).map((post) => (
              <a key={post._id} href={`/blog/${post.slug.current}`} className="window-card">
                <div className="window-media" style={{ height: '200px' }}>
                  <img src={urlFor(post.mainImage).width(600).url()} alt={post.title} loading="lazy" />
                </div>
                <div className="window-info">
                  <h4 className="window-card-title">{post.title}</h4>
                  <p style={{ color: '#ccc', fontSize: '0.75rem', lineHeight: '1.5', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden', margin: 0, fontWeight: '500' }}>
                    {post.excerpt}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </section>
      )}
    </>
  );
}

export async function getStaticProps() {
  const posts = await client.fetch(`*[_type == "post"] | order(publishedAt desc)[0...3]`);
  const properties = await client.fetch(`*[_type == "property" && !(slug.current in $hidden)] | order(_createdAt desc)[0...3]`, { hidden: hiddenSlugs });
  
  let igPosts = [];
  try {
    const igId = process.env.NEXT_PUBLIC_IG_ID;
    const token = process.env.IG_ACCESS_TOKEN;
    if (igId && token) {
      const response = await fetch(`https://graph.facebook.com/v21.0/${igId}/media?fields=id,media_url,thumbnail_url,permalink,media_type,caption&limit=3&access_token=${token}`);
      const igData = await response.json();
      if (igData.error) {
        console.error('[instagram] API hatası:', igData.error.code, igData.error.type, igData.error.message);
      }
      igPosts = (igData.data || []).map((p) => ({
        id: p.id,
        permalink: p.permalink,
        caption: p.caption || null,
        // Video/reel için hafif kapak görseli kullanılır
        image: p.media_type === 'VIDEO' ? (p.thumbnail_url || null) : (p.media_url || null),
        isVideo: p.media_type === 'VIDEO',
      })).filter((p) => p.image);
    } else {
      console.error('[instagram] NEXT_PUBLIC_IG_ID veya IG_ACCESS_TOKEN tanımlı değil');
    }
  } catch (err) { console.error('[instagram] istek başarısız:', err); }

  return { props: { posts, igPosts, properties }, revalidate: 60 };
}
