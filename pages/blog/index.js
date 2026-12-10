import { createClient } from "next-sanity";
import imageUrlBuilder from "@sanity/image-url";
import Head from 'next/head';

const client = createClient({ projectId: 'k8cd67dp', dataset: "production", apiVersion: "2023-01-01", useCdn: false });
const builder = imageUrlBuilder(client);
const urlFor = (source) => builder.image(source).auto('format').quality(75);

export default function BlogIndex({ posts }) {
  return (
    <>
      <Head>
        <title>Yazılar | M. Onur Kılıç</title>
        <meta name="description" content="Gayrimenkul alım-satımı, arsa, 2B ve yatırım üzerine rehberler; tapu masrafları, kooperatif ve bölge incelemeleriyle doğru kararı verin." />
      </Head>

      <style dangerouslySetInnerHTML={{ __html: `
        .blog-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: 30px; max-width: 1200px; margin: 60px auto 120px auto; padding: 0 20px; width: 100%; }
        .blog-card { text-decoration: none; background: #1a1a1a; border: 1px solid rgba(189, 30, 36, 0.15); overflow: hidden; display: flex; flex-direction: column; transition: 0.3s; }
        .blog-card:hover { border-color: #bd1e24; transform: translateY(-5px); }
        @media (max-width: 768px) { .blog-grid { grid-template-columns: 1fr; margin-top: 40px; } }
      `}} />

      <main style={{ flex: 1 }}>
        <h1 style={{ textAlign: 'center', color: '#e5484d', margin: '120px 0 20px 0', letterSpacing: '4px', fontWeight: '800', fontSize: '2.5rem' }}>YAZILAR</h1>
        <p style={{ textAlign: 'center', color: '#f8f8f8', marginBottom: '40px', padding: '0 20px', letterSpacing: '1px', opacity: 0.8, fontWeight: '500' }}>Gayrimenkul alım-satımı, arsa ve yatırım üzerine notlarım.</p>
        
        <div className="blog-grid">
          {posts && posts.filter((p) => p.mainImage && p.slug?.current).map((post) => (
            <a href={`/blog/${post.slug?.current}`} key={post._id} className="blog-card">
              <img src={urlFor(post.mainImage).width(700).height(440).fit('crop').url()} style={{ width: '100%', height: '220px', objectFit: 'cover' }} alt={post.title} loading="lazy" />
              <div style={{ padding: '25px', flex: 1 }}>
                <h3 style={{ color: '#ffffff', marginBottom: '15px', fontSize: '1.4rem', lineHeight: '1.4', fontWeight: '700' }}>{post.title}</h3>
                <p style={{ color: '#ccc', fontSize: '1rem', lineHeight: '1.6', marginBottom: '20px', fontWeight: '500' }}>{post.excerpt}</p>
                <span style={{ color: '#e5484d', fontSize: '0.9rem', fontWeight: 'bold', letterSpacing: '1px' }}>DEVAMINI OKU →</span>
              </div>
            </a>
          ))}
        </div>
      </main>
    </>
  );
}

export async function getStaticProps() {
  const posts = await client.fetch(`*[_type == "post"] | order(publishedAt desc)`);
  return { props: { posts }, revalidate: 10 };
}