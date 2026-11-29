import Head from 'next/head';
import { waLink } from '../lib/whatsapp';

export default function Contact() {
  return (
    <>
      <Head>
        <title>İletişim | M. Onur Kılıç</title>
        <meta name="description" content="M. Onur Kılıç ile iletişime geçin: Keller Williams Borsa Beytepe ve Oran (One Tower) ofisleri. WhatsApp, telefon ve e-posta." />
      </Head>

      <style dangerouslySetInnerHTML={{ __html: `
        .contact-container { max-width: 1100px; margin: 120px auto; padding: 0 20px; font-family: 'Inter', sans-serif; }
        .contact-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 60px; margin-top: 50px; align-items: start; }
        .contact-info h2 { color: #e5484d; font-size: 2.5rem; font-weight: 800; letter-spacing: 4px; margin-bottom: 30px; text-transform: uppercase; }
        .info-item { margin-bottom: 30px; border-left: 3px solid #bd1e24; padding-left: 15px; }
        .info-item h3 { color: #fff; font-size: 0.8rem; letter-spacing: 2px; margin-bottom: 8px; opacity: 0.75; text-transform: uppercase; }
        .info-item p, .info-item a { color: #ffffff; font-size: 1.2rem; text-decoration: none; display: block; font-weight: 600; line-height: 1.5; }
        .info-item a:hover { color: #e5484d; transition: 0.3s; }
        
        .map-wrapper { 
          margin-top: 50px; 
          border: 1px solid rgba(189,30,36,0.25); 
          height: 450px; 
          overflow: hidden;
          border-radius: 4px;
          filter: grayscale(1) invert(0.9) contrast(1.2); /* Karanlık tema uyumu */
        }
        .map-wrapper iframe { width: 100% !important; height: 100% !important; border: 0; }
        
        @media (max-width: 768px) {
          .contact-container { margin: 60px auto; }
          .contact-grid { grid-template-columns: 1fr; gap: 40px; }
          .contact-info h2 { font-size: 1.8rem; }
          .map-wrapper { height: 350px; margin-top: 20px; }
          .info-item p, .info-item a { font-size: 1.1rem; }
        }
      `}} />

      <main className="contact-container" style={{ flex: 1 }}>
        <div className="contact-grid">
          
          {/* İLETİŞİM BİLGİLERİ */}
          <div className="contact-info">
            <h2>İLETİŞİM</h2>
            <p style={{ color: '#ccc', lineHeight: '1.7', fontSize: '1.1rem', marginBottom: '40px', maxWidth: '450px', fontWeight: '500' }}>
              Mülkünüzü satmak, yatırım yapmak ya da sadece fikir almak için bana WhatsApp’tan, telefonla veya e-postayla ulaşabilirsiniz.
            </p>
            
            <div className="info-item">
              <h3>İLETİŞİM KİŞİSİ</h3>
              <p>M. Onur Kılıç</p>
            </div>

            <div className="info-item">
              <h3>OFİS</h3>
              <p>Keller Williams Borsa</p>
            </div>

            <div className="info-item">
              <h3>ADRESLER</h3>
              <p style={{ fontWeight: '500', opacity: 0.9 }}><strong>Beytepe:</strong> Kanuni Sultan Süleyman Blv 18/AA D:1, 06800 Çankaya/Ankara</p>
              <p style={{ fontWeight: '500', opacity: 0.9, marginTop: '8px' }}><strong>Oran:</strong> One Tower, Oran Mah. Kudüs Cad. No: 6/A, Daire: 16-01, Çankaya/Ankara</p>
            </div>

            <div className="info-item">
              <h3>TELEFON</h3>
              <a href="tel:+905416406909">0541 640 69 09</a>
            </div>

            <div className="info-item">
              <h3>E-POSTA</h3>
              <a href="mailto:hello@monurkilic.com">hello@monurkilic.com</a>
            </div>

            <div style={{ marginTop: '40px' }}>
              <a href={waLink('iletisim', 'Merhaba Onur Bey, web sitenizden ulaşıyorum.')} 
                 target="_blank" 
                 rel="noreferrer" 
                 style={{ display: 'inline-block', padding: '18px 45px', background: '#bd1e24', color: '#ffffff', textDecoration: 'none', fontWeight: '900', fontSize: '0.9rem', letterSpacing: '2px', borderRadius: '4px', transition: '0.3s' }}>
                WHATSAPP İLETİŞİME GEÇ
              </a>
            </div>
          </div>

          {/* GOOGLE MAPS */}
          <div className="map-wrapper">
             <iframe 
                src="https://maps.google.com/maps?q=Keller%20Williams%20Borsa%20Beytepe&t=&z=15&ie=UTF8&iwloc=&output=embed" 
                allowFullScreen="" 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade">
             </iframe>
          </div>

        </div>
      </main>
    </>
  );
}
