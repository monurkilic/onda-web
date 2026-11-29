import Head from 'next/head';
import { waLink } from '../lib/whatsapp';
import { PERSON_JSONLD } from '../lib/jsonld';

const PROFILE_JSONLD = { '@context': 'https://schema.org', '@type': 'ProfilePage', url: 'https://www.monurkilic.com/about', mainEntity: PERSON_JSONLD };

export default function About() {
  return (
    <>
      <Head>
        <title>Hakkımda | M. Onur Kılıç</title>
        <meta name="description" content="M. Onur Kılıç, Keller Williams Borsa ekibinden, MYK Seviye 5 belgeli; arsa, konut ve yatırım projelerinde şeffaf bilgi, hesaba dayalı karar." />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(PROFILE_JSONLD) }} />
      </Head>

      <style dangerouslySetInnerHTML={{ __html: `
        /* Ana Konteyner ve Font Ayarı */
        .about-page { 
          max-width: 1100px; 
          margin: 120px auto; 
          padding: 0 20px; 
          color: #ffffff; 
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
          -webkit-font-smoothing: antialiased;
        }

        .about-header { text-align: center; margin-bottom: 100px; }
        
        /* Başlıklar */
        .about-title { 
          color: #e5484d; 
          font-size: 3.5rem; 
          font-weight: 800; 
          letter-spacing: 6px; 
          margin-bottom: 15px;
          text-transform: uppercase;
        }
        
        .about-subtitle { 
          color: #ffffff; 
          font-size: 1rem; 
          letter-spacing: 5px; 
          font-weight: 400;
          opacity: 0.9;
        }

        /* Hikaye Metni */
        .story-text { 
          font-size: 1.25rem; 
          line-height: 1.8; 
          margin-bottom: 35px; 
          font-weight: 500; 
          text-align: left;
          color: #f8f8f8; 
        }

        .highlight { 
          color: #e5484d; 
          font-weight: 800; 
        }

        /* Felsefe Kutusu - Keller Williams Kırmızısı */
        .philosophy-card {
          background: #bd1e24;
          color: #ffffff;
          padding: 60px;
          margin: 80px 0;
          border-radius: 4px;
          position: relative;
        }
        .philosophy-card p {
          font-size: 1.8rem;
          font-weight: 700;
          line-height: 1.5;
          margin: 0;
        }
        .philosophy-card::after {
          content: '"';
          position: absolute;
          top: 10px;
          left: 20px;
          font-size: 8rem;
          opacity: 0.15;
          font-family: serif;
          color: #fff;
        }

        /* Vizyon Kartları */
        .vision-grid { 
          display: grid; 
          grid-template-columns: 1fr 1fr; 
          gap: 40px; 
          margin-top: 100px; 
        }
        .vision-item { 
          background: #1a1a1a; 
          border: 2px solid rgba(189, 30, 36, 0.2); 
          padding: 45px; 
          transition: 0.4s cubic-bezier(0.165, 0.84, 0.44, 1);
        }
        .vision-item:hover { 
          background: #bd1e24; 
          border-color: #bd1e24;
        }
        .vision-item:hover h3, .vision-item:hover p { 
          color: #ffffff; 
        }

        .vision-item h3 { 
          color: #e5484d; 
          font-size: 1.3rem; 
          font-weight: 800; 
          margin-bottom: 20px; 
          letter-spacing: 2px;
          transition: 0.3s;
        }
        .vision-item p { 
          color: #ffffff; 
          font-size: 1.05rem; 
          font-weight: 600; 
          line-height: 1.6;
        }

        /* İmza Alanı */
        .footer-sig { 
          margin-top: 100px; 
          text-align: right; 
          border-top: 1px solid rgba(189, 30, 36, 0.2);
          padding-top: 40px;
        }
        .sig-name { color: #e5484d; font-size: 1.8rem; font-weight: 800; display: block; }
        .sig-title { color: #ffffff; font-size: 0.9rem; letter-spacing: 3px; font-weight: 600; margin-top: 5px; display: block; }

        @media (max-width: 768px) {
          .about-title { font-size: 2.2rem; }
          .philosophy-card { padding: 30px; }
          .philosophy-card p { font-size: 1.3rem; }
          .vision-grid { grid-template-columns: 1fr; }
          .story-text { font-size: 1.1rem; }
        }
      `}} />

      <main className="about-page">
        <header className="about-header">
          <h1 className="about-title">M. Onur Kılıç</h1>
          <p className="about-subtitle">Keller Williams Borsa · MYK Seviye 5 belgeli</p>
        </header>

        <section>
          <p className="story-text">
            Mayıs 2026’dan bu yana <span className="highlight">Keller Williams Borsa</span> ekibindeyim; Beytepe ve Oran (One Tower) ofislerinden çalışıyorum.
            Arsa, konut ve yatırım projelerinde hem mülkünü satmak isteyenlere hem de doğru yatırımı arayanlara yol gösteriyorum.
            MYK Seviye 5 Sorumlu Emlak Danışmanı belgesine sahibim.
          </p>

          <div className="philosophy-card">
            <p>
              "Kendi yakın çevreme, aileme ve dostlarıma en doğru arsa ve gayrimenkul yatırımlarını sunmak amacıyla çıktığım bu yolda; bugün tüm danışanlarıma aynı 'yakın çevre' titizliğiyle yaklaşıyorum."
            </p>
          </div>

          <p className="story-text">
            Gayrimenkule <span className="highlight">pazarlama ve insan kaynakları</span> geçmişiyle geldim. Bu yüzden bir mülkü satarken
            fiyat kadar onu doğru anlatmayı ve doğru kişiye ulaştırmayı da önemsiyorum. Yazılıma olan merakımla kira getirisi
            hesaplayıcısı gibi araçları da kendim geliştiriyorum; böylece kararlarınızı tahminle değil, hesapla verebiliyorsunuz.
          </p>

          <p className="story-text">
            Ankara’daki ilanlarımın yanında Keller Williams Borsa’nın Ege’deki, İngiltere’deki ve Karadağ’daki yatırım projelerini de
            pazarlıyorum. Her birinde fiyatı, ölçüleri, tapu durumunu ve riskleri açıkça paylaşırım.
          </p>
        </section>

        <div className="vision-grid">
          <div className="vision-item">
            <h3>ŞEFFAF BİLGİ</h3>
            <p>Fiyat, ölçü, tapu ve imar durumunu açıkça yazarım; temsili görselleri ve belirsizlikleri işaretlerim.</p>
          </div>
          <div className="vision-item">
            <h3>HESAPLA KARAR</h3>
            <p>Satışta emsal ve piyasa verisiyle fiyat önerisi; alımda tapu harcı, masraflar ve giderler dahil net getiri hesabı.</p>
          </div>
          <div className="vision-item">
            <h3>PAZARLAMA</h3>
            <p>Profesyonel görsel, video ve sosyal medya ile mülkünüzü Keller Williams ağı üzerinden doğru alıcıya ulaştırırım.</p>
          </div>
          <div className="vision-item">
            <h3>TEK MUHATAP</h3>
            <p>İlk görüşmeden tapuya kadar süreç boyunca muhatabınız benim; WhatsApp’tan doğrudan ulaşabilirsiniz.</p>
          </div>
        </div>

        <footer className="footer-sig">
          <span className="sig-name">M. Onur Kılıç</span>
          <span className="sig-title">Keller Williams Borsa</span>
        </footer>

        <div style={{ marginTop: '80px', textAlign: 'center' }}>
          <a href={waLink('hakkimda', 'Merhaba Onur Bey, web sitenizden ulaşıyorum.')} target="_blank" rel="noreferrer" style={{ 
            display: 'inline-block', 
            padding: '22px 60px', 
            background: '#bd1e24', 
            color: '#ffffff', 
            textDecoration: 'none', 
            fontSize: '1rem', 
            fontWeight: '900', 
            letterSpacing: '3px',
            borderRadius: '4px',
            transition: '0.3s'
          }}>
            WHATSAPP’TAN YAZIN
          </a>
        </div>
      </main>
    </>
  );
}