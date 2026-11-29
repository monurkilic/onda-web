import { createClient } from "next-sanity";
import projects, { listings } from "../data/projects";

const hiddenSlugs = listings.map((l) => l.legacySanitySlug).filter(Boolean);

const client = createClient({
  projectId: 'k8cd67dp',
  dataset: "production",
  apiVersion: "2023-01-01",
  useCdn: false
});

// Site adresi
const BASE_URL = 'https://www.monurkilic.com';

function generateSiteMap(properties, posts) {
  return `<?xml version="1.0" encoding="UTF-8"?>
  <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
    <url><loc>${BASE_URL}</loc></url>
    <url><loc>${BASE_URL}/about</loc></url>
    <url><loc>${BASE_URL}/contact</loc></url>
    <url><loc>${BASE_URL}/portfolio</loc></url>
    <url><loc>${BASE_URL}/blog</loc></url>
    <url><loc>${BASE_URL}/tools</loc></url>
    <url><loc>${BASE_URL}/kira-artis-hesaplama</loc></url>
    <url><loc>${BASE_URL}/satis-masrafi-hesaplama</loc></url>
    <url><loc>${BASE_URL}/konut-kredisi-hesaplama</loc></url>
    <url><loc>${BASE_URL}/kira-getirisi-hesaplama</loc></url>
    <url><loc>${BASE_URL}/valuation</loc></url>
    ${projects.map(({ slug }) => `<url><loc>${BASE_URL}/projects/${slug}</loc></url>`).join('')}
    ${listings.map(({ slug }) => `<url><loc>${BASE_URL}/portfolio/${slug}</loc></url>`).join('')}
    ${properties.map(({ slug }) => `
      <url>
        <loc>${BASE_URL}/portfolio/${slug.current}</loc>
      </url>
    `).join('')}
    ${posts.map(({ slug }) => `
      <url>
        <loc>${BASE_URL}/blog/${slug.current}</loc>
      </url>
    `).join('')}
  </urlset>
`;
}

export async function getServerSideProps({ res }) {
  // Hem mülkleri hem de blog yazılarını aynı anda çekiyoruz
  const [properties, posts] = await Promise.all([
    client.fetch(`*[_type == "property" && defined(slug.current) && !(slug.current in $hidden)]{slug}`, { hidden: hiddenSlugs }),
    client.fetch(`*[_type == "post" && defined(slug.current)]{slug}`)
  ]);

  const sitemap = generateSiteMap(properties, posts);

  res.setHeader('Content-Type', 'text/xml');
  res.write(sitemap);
  res.end();

  return { props: {} };
}

// Çift olan fonksiyon teke düşürüldü
export default function SiteMap() {}