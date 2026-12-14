import { createClient } from "next-sanity";
import imageUrlBuilder from "@sanity/image-url";
import Head from 'next/head';
import { PortableText } from '@portabletext/react';
import { BLOG_FAQ } from '../../data/blogFaq';
import { waLink } from '../../lib/whatsapp';
import { breadcrumb } from '../../lib/jsonld';
import ContactForm from '../../components/ContactForm';
import { FeaturedProjects } from '../../components/Promo';

const client = createClient({
  projectId: 'k8cd67dp',
  dataset: "production",
  apiVersion: "2023-01-01",
  useCdn: false
});

const builder = imageUrlBuilder(client);
const urlFor = (source) => (source ? builder.image(source).auto('format').quality(75) : null);

const SITE_URL = 'https://www.monurkilic.com';
const CATEGORY_LABELS = { piyasa: 'Piyasa Analizi', yatirim: 'Yatırım', bolge: 'Bölge İncelemesi', haber: 'Haber', rehber: 'Rehber' };

// Yazı içindeki linkler: site içi linkler aynı sekmede, dış linkler ve WhatsApp yeni sekmede açılır
const SITE_HOST = /^https?:\/\/(www\.)?monurkilic\.com/i;
// Studio'ya düz metin yapıştırılınca tek bloğa birleşen satırları ayırır:
// her satır ayrı paragraf, "- " ile başlayan satırlar madde işareti olur.
function normalizeBody(body) {
  if (!Array.isArray(body)) return body;
  const out = [];
  body.forEach((block) => {
    const hasBreak = block?._type === 'block' && !block.listItem &&
      (block.children || []).some((c) => typeof c.text === 'string' && c.text.includes('\n'));
    const isEmpty = block?._type === 'block' && !block.listItem &&
      !(block.children || []).some((c) => (c.text || '').trim());
    if (isEmpty) return;
    if (!hasBreak) { out.push(block); return; }
    const lines = [[]];
    block.children.forEach((child) => {
      const parts = String(child.text ?? '').split('\n');
      parts.forEach((part, i) => {
        if (i > 0) lines.push([]);
        if (part) lines[lines.length - 1].push({ ...child, _key: `${child._key}-${lines.length}-${i}`, text: part });
      });
    });
    lines.forEach((spans, i) => {
      if (!spans.length || !spans.map((x) => x.text).join('').trim()) return;
      const isItem = /^\s*[-•]\s+/.test(spans[0].text);
      if (isItem) spans[0] = { ...spans[0], text: spans[0].text.replace(/^\s*[-•]\s+/, '') };
      out.push({
        ...block,
        _key: `${block._key}-${i}`,
        children: spans,
        ...(isItem ? { listItem: 'bullet', level: 1, style: 'normal' } : {}),
      });
    });
  });
  return out;
}

// Yazının konusuna göre sonda önerilecek hesaplayıcı
const TOOLS = {
  kira: { href: '/kira-artis-hesaplama', title: 'Kira Artış Hesaplama', text: 'Bu ay kiraya yasal olarak en fazla ne kadar zam yapılabilir?' },
  masraf: { href: '/satis-masrafi-hesaplama', title: 'Satış Masrafı Hesaplama', text: 'Tapu harcı, hizmet bedeli ve vergi: alıcı ve satıcı ne öder?' },
  getiri: { href: '/kira-getirisi-hesaplama', title: 'Kira Getirisi Hesaplama', text: 'Bir evin net kira getirisini ve amortisman süresini hesaplayın.' },
  kredi: { href: '/konut-kredisi-hesaplama', title: 'Konut Kredisi Hesaplama', text: 'Aylık taksit, toplam geri ödeme ve yıl yıl kalan borç.' },
};
// "Sık sorulan sorular" başlığının altındaki H3 soru + paragraf cevaplarından FAQPage şeması
function extractFaq(blocks) {
  if (!Array.isArray(blocks)) return [];
  const txt = (b) => (b.children || []).map((c) => c.text || '').join('').trim();
  const start = blocks.findIndex((b) => b._type === 'block' && b.style === 'h2' && /sık sorulan/i.test(txt(b)));
  if (start < 0) return [];
  const out = [];
  let cur = null;
  for (let i = start + 1; i < blocks.length; i++) {
    const b = blocks[i];
    if (b._type !== 'block') continue;
    if (b.style === 'h2') break;
    if (b.style === 'h3') { cur = { q: txt(b), a: [] }; out.push(cur); continue; }
    if (cur && txt(b)) cur.a.push(txt(b));
  }
  return out.filter((f) => f.q && f.a.length);
}

// WhatsApp butonu gösterilmeyecek yazılar
const NO_WA_SLUGS = ['2027-tapu-masraflari', '2b-arazi-nedir-alinir-mi', 'dalaman-gol-manzarali-2b-arazi'];

function pickTool(post) {
  const t = `${post.title || ''} ${post.excerpt || ''}`.toLocaleLowerCase('tr-TR');
  if (/kira (art|zam)|kiracı|ev sahibi|tüfe/.test(t)) return TOOLS.kira;
  if (/kredi|taksit|faiz/.test(t)) return TOOLS.kredi;
  if (/tapu|kooperatif|satış|satarken|alırken|masraf|harç|vergi/.test(t)) return TOOLS.masraf;
  return TOOLS.getiri;
}

// Yazının ortasına hesaplayıcı kutusu: ilk görselden (ve onu izleyen listeden) sonra,
// görsel yoksa yazının ortasında bir liste dışı noktada
function splitForToolBox(blocks) {
  if (!Array.isArray(blocks) || blocks.length < 6) return [blocks, []];
  const isList = (b) => b && b._type === 'block' && b.listItem;
  let i = blocks.findIndex((b) => b && b._type === 'image');
  if (i >= 0) {
    i += 1;
    while (i < blocks.length && isList(blocks[i])) i += 1;
  } else {
    i = Math.floor(blocks.length / 2);
    while (i < blocks.length && (isList(blocks[i - 1]) || isList(blocks[i]))) i += 1;
  }
  if (i <= 0 || i >= blocks.length) return [blocks, []];
  return [blocks.slice(0, i), blocks.slice(i)];
}

const ptComponents = {
  types: {
    image: ({ value }) => {
      if (!value?.asset) return null;
      return (
        <figure className="post-figure" style={{ margin: '32px 0' }}>
          <img
            src={urlFor(value).width(1400).url()}
            alt={value.alt || ''}
            loading="lazy"
            style={{ width: '100%', height: 'auto', borderRadius: 8, display: 'block' }}
          />
        </figure>
      );
    },
  },
  marks: {
    link: ({ value, children }) => {
      const raw = value?.href || '';
      const href = raw.replace(SITE_HOST, '') || '/';
      const internal = href.startsWith('/') && !href.startsWith('//');
      const newTab = !internal || href.startsWith('/wa/');
      return (
        <a
          href={href}
          className="post-link"
          {...(newTab ? { target: '_blank', rel: internal ? 'noopener' : 'noopener noreferrer' } : {})}
        >
          {children}
        </a>
      );
    },
  },
};

export default function PostDetail({ post, related = [] }) {
  if (!post) return <div style={{ color: '#fff', textAlign: 'center', padding: '100px' }}>Yazı yükleniyor...</div>;

  const plain = (post.body || []).map((b) => (b.children || []).map((c) => c.text || '').join(' ')).join(' ');
  const readMinutes = Math.max(1, Math.round(plain.split(/\s+/).filter(Boolean).length / 200));
  const postUrl = `${SITE_URL}/blog/${post.slug?.current || ''}`;
  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.excerpt,
    datePublished: post.publishedAt,
    dateModified: post._updatedAt || post.publishedAt,
    image: post.mainImage ? urlFor(post.mainImage).width(1200).url() : `${SITE_URL}/paylasim-onur-kilic.jpg`,
    mainEntityOfPage: postUrl,
    inLanguage: 'tr-TR',
    author: { '@type': 'Person', name: 'M. Onur Kılıç', url: `${SITE_URL}/about` },
    publisher: { '@type': 'Person', name: 'M. Onur Kılıç', url: SITE_URL },
  };

  return (
    <>
      <Head>
        <title>{post.seoTitle || ((post.title || '').length > 45 ? post.title : `${post.title} | M. Onur Kılıç`)}</title>
        <meta name="description" content={post.excerpt} />
        {/* Open Graph / Sosyal Medya Paylaşımları İçin */}
        <meta property="og:title" content={post.title} />
        <meta key="og:image" property="og:image" content={post.mainImage ? urlFor(post.mainImage).width(1200).height(630).fit('crop').url() : `${SITE_URL}/paylasim-onur-kilic.jpg`} />
        <meta key="og:type" property="og:type" content="article" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
        {(() => { const faq = [...extractFaq(post.body), ...(BLOG_FAQ[post.slug?.current] || []).map((f) => ({ q: f.q, a: [f.a] }))]; return faq.length > 0 && (
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
            '@context': 'https://schema.org', '@type': 'FAQPage',
            mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a.join(' ') } })),
          }) }} />
        ); })()}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb([{ name: 'Ana Sayfa', path: '/' }, { name: 'Yazılar', path: '/blog' }, { name: post.title, path: `/blog/${post.slug?.current || ''}` }])) }} />
      </Head>

      <style dangerouslySetInnerHTML={{ __html: `
.blog-post-page { 
          max-width: 900px; 
          margin: 80px auto 120px auto; 
          padding: 60px 64px; 
          background: #f7f5f2;
          border-radius: 6px;
          box-shadow: 0 30px 60px rgba(0,0,0,0.45);
          color: #222222; 
          font-family: 'Inter', sans-serif;
          -webkit-font-smoothing: antialiased;
        }

        .post-header { margin-bottom: 50px; text-align: left; }
        .post-category { color: #bd1e24; font-size: 0.8rem; letter-spacing: 3px; text-transform: uppercase; font-weight: 700; margin-bottom: 15px; display: block; }
        .post-title { color: #111111; font-size: 3rem; font-weight: 800; line-height: 1.2; letter-spacing: -1px; margin-bottom: 20px; }
        .post-date { color: #666666; font-size: 0.9rem; font-weight: 500; }

        .main-hero-img { width: 100%; height: auto; border-radius: 4px; margin-bottom: 60px; border: 1px solid rgba(0,0,0,0.08); }

        /* Blog İçerik Fontları */
        .post-content { 
          font-size: 1.25rem; 
 line-height: 1.85; 
          font-weight: 400; 
          color: #2a2a2a; 
        }
        
        .post-content p { margin-bottom: 30px; }

        .post-content a.post-link { color: #111111; text-decoration: underline; text-decoration-color: #bd1e24; text-decoration-thickness: 2px; text-underline-offset: 4px; transition: color 0.2s; }
        .post-content a.post-link:hover { color: #bd1e24; }
        
        .post-content h2 { 
          color: #bd1e24; 
          font-size: 2rem; 
          font-weight: 800; 
          margin: 60px 0 30px 0; 
          border-left: 5px solid #bd1e24;
          padding-left: 20px;
        }

        .post-content h3 { 
          color: #111111; 
          font-size: 1.5rem; 
          font-weight: 700; 
          margin-bottom: 20px; 
          text-decoration: underline;
          text-underline-offset: 8px;
          text-decoration-color: rgba(189, 30, 36, 0.5);
        }

        .post-content ul, .post-content ol { margin-bottom: 30px; padding-left: 20px; }
        .post-content li { margin-bottom: 15px; }

        .post-content img { width: 100%; height: auto; margin: 40px 0; border: 1px solid rgba(189, 30, 36, 0.15); }

        /* İlgili kutusu */
        .rel { margin-top: 60px; }
        .rel-h { font-size: 0.8rem; font-weight: 800; letter-spacing: 2px; color: #bd1e24; text-transform: uppercase; margin: 0 0 16px 0; }
        .rel-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }
        .rel-card { display: block; padding: 22px; background: #fff; border: 1px solid rgba(0,0,0,0.08); text-decoration: none; color: #222; transition: .25s; }
        .rel-card:hover { border-color: #bd1e24; transform: translateY(-3px); }
        .rel-card.tool { background: #1a1a1a; color: #fff; border-color: #1a1a1a; }
        .rel-card small { display: block; font-size: 0.7rem; font-weight: 800; letter-spacing: 1.5px; color: #bd1e24; text-transform: uppercase; margin-bottom: 8px; }
        .rel-card.tool small { color: #e5484d; }
        .rel-card b { display: block; font-size: 1.05rem; line-height: 1.4; margin-bottom: 8px; }
        .rel-card span { display: block; font-size: 0.9rem; line-height: 1.55; color: #555; }
        .rel-card.tool span { color: #c4c4c4; }
        @media (max-width: 768px) { .rel-grid { grid-template-columns: 1fr; } }

        /* Yazı ortası hesaplayıcı kutusu */
        .post-content a.mid-tool { display: block; margin: 10px 0 40px 0; padding: 26px 28px; background: #1a1a1a; border-left: 5px solid #bd1e24; color: #fff; text-decoration: none; border-radius: 4px; transition: transform .2s, box-shadow .2s; }
        .post-content a.mid-tool:hover { transform: translateY(-2px); box-shadow: 0 10px 24px rgba(0,0,0,0.25); }
        .mid-tool small { display: block; font-size: 0.72rem; font-weight: 800; letter-spacing: 1.5px; color: #e5484d; text-transform: uppercase; margin-bottom: 6px; }
        .mid-tool b { display: block; font-size: 1.15rem; line-height: 1.4; margin-bottom: 6px; }
        .mid-tool span { display: block; font-size: 0.95rem; line-height: 1.55; color: #c4c4c4; }
        .mid-tool em { display: inline-block; margin-top: 12px; font-style: normal; font-weight: 800; font-size: 0.85rem; letter-spacing: 1px; color: #e5484d; }

        /* Yazı sonu SSS */
        .post-faq { margin-top: 50px; }
        .post-faq h2 { color: #bd1e24; font-size: 2rem; font-weight: 800; margin: 0 0 20px 0; border-left: 5px solid #bd1e24; padding-left: 20px; }
        .post-faq details { border-bottom: 1px solid rgba(0,0,0,0.1); padding: 18px 0; }
        .post-faq summary { cursor: pointer; font-weight: 700; font-size: 1.15rem; color: #111; }
        .post-faq p { margin: 12px 0 0 0; font-size: 1.1rem; line-height: 1.75; color: #333; }

        /* Yazı sonu iletişim kutusu */
        .post-cta { margin-top: 70px; padding: 32px; background: #1a1a1a; border: 1px solid rgba(189, 30, 36, 0.35); border-left: 5px solid #bd1e24; display: flex; gap: 28px; align-items: center; justify-content: space-between; flex-wrap: wrap; }
        .post-cta-title { font-size: 1.35rem; font-weight: 800; margin: 0 0 8px 0; color: #fff; }
        .post-cta-text { font-size: 1rem; color: #cccccc; margin: 0; line-height: 1.6; max-width: 460px; }
        .post-cta-buttons { display: flex; gap: 12px; flex-wrap: wrap; }
        .post-cta-btn { padding: 14px 20px; font-weight: 800; font-size: 0.85rem; letter-spacing: 1px; text-decoration: none; border-radius: 4px; transition: 0.3s; }
        .post-cta-btn.primary { background: #bd1e24; color: #fff; }
        .post-cta-btn.primary:hover { background: #a0181d; }
        .post-cta-btn.wa { border: 1px solid #25D366; color: #25D366; }
        .post-cta-btn.wa:hover { background: #25D366; color: #fff; }
        @media (max-width: 768px) { .post-cta { padding: 24px; } .post-cta-buttons { width: 100%; } .post-cta-btn { flex: 1; text-align: center; } }

        /* Alt Bölüm */
        .post-footer { 
          margin-top: 80px; 
          padding-top: 40px; 
          border-top: 1px solid rgba(0,0,0,0.1); 
          display: flex; 
          justify-content: space-between; 
          align-items: center; 
        }
        .back-btn { color: #bd1e24; text-decoration: none; font-weight: 700; font-size: 0.9rem; letter-spacing: 1px; transition: 0.3s; }
        .back-btn:hover { color: #111111; }

        @media (max-width: 768px) {
          .post-title { font-size: 2rem; }
          .post-content { font-size: 1.1rem; }
          .blog-post-page { margin: 30px 12px 80px 12px; padding: 32px 20px; }
        }
      `}} />

      <main className="blog-post-page">
        <header className="post-header">
          <span className="post-category">{CATEGORY_LABELS[post.category] || 'Yazı'}</span>
          <h1 className="post-title">{post.title}</h1>
          <p className="post-date">{new Date(post.publishedAt).toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' })} · {readMinutes} dk okuma</p>
        </header>

        {post.mainImage && (
          <img src={urlFor(post.mainImage).width(1400).url()} className="main-hero-img" alt={post.title} width="1400" height="788" style={{ height: 'auto' }} />
        )}

        <article className="post-content">
          {(() => {
            const [first, rest] = splitForToolBox(normalizeBody(post.body));
            const tool = pickTool(post);
            return (
              <>
                <PortableText value={first} components={ptComponents} />
                {rest.length > 0 && (
                  <a href={tool.href} className="mid-tool">
                    <small>Ücretsiz hesaplayıcı</small>
                    <b>Kendi rakamlarınızı hesaplayın: {tool.title}</b>
                    <span>{tool.text}</span>
                    <em>HESAPLA →</em>
                  </a>
                )}
                <PortableText value={rest} components={ptComponents} />
              </>
            );
          })()}
        </article>

        {(BLOG_FAQ[post.slug?.current] || []).length > 0 && (
          <section className="post-faq" aria-label="Sık sorulan sorular">
            <h2>Sık sorulan sorular</h2>
            {BLOG_FAQ[post.slug.current].map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </section>
        )}

        <FeaturedProjects kaynak={`blog/${post.slug?.current || 'yazi'}`} />

        <section className="rel" aria-label="İlgili içerikler">
          <p className="rel-h">Bunlar da işinize yarayabilir</p>
          <div className="rel-grid">
            {(() => { const tool = pickTool(post); return (
              <a href={tool.href} className="rel-card tool"><small>Hesaplayıcı</small><b>{tool.title}</b><span>{tool.text}</span></a>
            ); })()}
            {related.map((r) => (
              <a key={r.slug} href={`/blog/${r.slug}`} className="rel-card">
                <small>{CATEGORY_LABELS[r.category] || 'Yazı'}</small>
                <b>{r.title}</b>
                {r.excerpt && <span>{r.excerpt.length > 110 ? `${r.excerpt.slice(0, 110).trim()}…` : r.excerpt}</span>}
              </a>
            ))}
          </div>
        </section>

        <aside className="post-cta">
          <div>
            <p className="post-cta-title">Aklınızda bir mülk ya da yatırım mı var?</p>
            <p className="post-cta-text">Satmak istediğiniz mülkün değerini birlikte çıkaralım ya da sorunuzu doğrudan sorun.</p>
          </div>
          <div className="post-cta-buttons">
            <a href="/valuation" className="post-cta-btn primary">ÜCRETSİZ DEĞERLEME</a>
{!NO_WA_SLUGS.includes(post.slug?.current) && (
                        <a href={waLink(`blog/${post.slug?.current || 'yazi'}`, `Merhaba Onur Bey, "${post.title}" yazınızı okudum, bir sorum var.`)} target="_blank" rel="noopener" className="post-cta-btn wa">WHATSAPP'TAN YAZ</a>
            )}
          </div>
        </aside>

        <section className="post-form" style={{ marginTop: '28px' }} aria-label="İletişim formu">
          <ContactForm source={`blog/${post.slug?.current || 'yazi'}`} title="Sorunuz mu var?" intro="Yazıyla ilgili sorunuzu ya da aklınızdaki mülkü yazın, size dönüş yapayım." />
        </section>

        <footer className="post-footer">
          <a href="/blog" className="back-btn">← TÜM YAZILAR</a>
          <div style={{ color: '#bd1e24', fontWeight: '800', letterSpacing: '2px', fontSize: '0.9rem' }}>M. ONUR KILIÇ</div>
        </footer>
      </main>
    </>
  );
}

export async function getServerSideProps({ params }) {
  const { slug } = params;
  const post = await client.fetch(`
    *[_type == "post" && slug.current == $slug][0]{
      title,
      seoTitle,
      "slug": slug,
      _updatedAt,
      publishedAt,
      category,
      mainImage,
      excerpt,
      body
    }
  `, { slug });

  if (!post) return { notFound: true };

  // Aynı kategoriden yazılar önce, sonra en yeniler
  const others = await client.fetch(
    `*[_type == "post" && defined(slug.current) && slug.current != $slug] | order(publishedAt desc)[0...20]{ title, "slug": slug.current, category, excerpt }`,
    { slug }
  ).catch(() => []);
  const related = [...others.filter((o) => o.category === post.category), ...others.filter((o) => o.category !== post.category)].slice(0, 2);

  return {
    props: { post, related }
  };
}