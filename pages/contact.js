import Head from 'next/head';
import { waLink } from '../lib/whatsapp';
import { CONTACT_JSONLD } from '../lib/jsonld';
import ContactForm from '../components/ContactForm';

const OFFICES = [
  { name: 'Beytepe Ofisi', address: 'Kanuni Sultan Süleyman Blv 18/AA D:1, 06800 Çankaya/Ankara', query: 'Keller Williams Borsa Beytepe, Kanuni Sultan Süleyman Bulvarı 18, Çankaya, Ankara' },
  { name: 'Oran Ofisi (One Tower)', address: 'Oran Mah. Kudüs Cad. No: 6/A, Daire: 16-01, Çankaya/Ankara', query: 'One Tower, Kudüs Caddesi 6, Oran, Çankaya, Ankara' },
];

export default function Contact() {
  return (
    <>
      <Head>
        <title>İletişim | M. Onur Kılıç</title>
        <meta name="description" content="M. Onur Kılıç ile iletişime geçin: Keller Williams Borsa Beytepe ve Oran (One Tower) ofisleri. WhatsApp, telefon ve e-posta." />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(CONTACT_JSONLD) }} />
      </Head>

      <style dangerouslySetInnerHTML={{ __html: `
        .contact-container { max-width: 1100px; margin: 120px auto; padding: 0 20px; font-family: 'Inter', sans-serif; }
        .contact-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 60px; margin-top: 50px; align-items: start; }
        .contact-info h1 { color: #e5484d; font-size: 2.5rem; font-weight: 800; letter-spacing: 4px; margin-bottom: 30px; text-transform: uppercase; }
        .info-item { margin-bottom: 30px; border-left: 3px solid #bd1e24; padding-left: 15px; }
        .info-item h3 { color: #fff; font-size: 0.8rem; letter-spacing: 2px; margin-bottom: 8px; opacity: 0.75; text-transform: uppercase; }
        .info-item p, .info-item a { color: #ffffff; font-size: 1.2rem; text-decoration: none; display: block; font-weight: 600; line-height: 1.5; }
        .info-item a:hover { color: #e5484d; transition: 0.3s; }
        
        .offices { margin-top: 50px; display: flex; flex-direction: column; gap: 28px; }
        .office { border: 1px solid rgba(189,30,36,0.25); border-radius: 4px; overflow: hidden; background: #1a1a1a; }
        .office-info { display: flex; justify-content: space-between; align-items: center; gap: 16px; padding: 16px 18px; flex-wrap: wrap; }
        .office-info b { display: block; font-size: 1rem; margin-bottom: 4px; }
        .office-info span { display: block; font-size: 0.85rem; color: #c4c4c4; line-height: 1.5; max-width: 340px; }
        .office-dir { background: #bd1e24; color: #fff; text-decoration: none; font-weight: 800; font-size: 0.8rem; letter-spacing: 1px; padding: 12px 16px; border-radius: 4px; white-space: nowrap; }
        .office-dir:hover { background: #a0181d; }
        .map-wrapper { 
          height: 240px; 
          overflow: hidden;
          border-radius: 4px;
          filter: grayscale(1) invert(0.9) contrast(1.2); /* Karanlık tema uyumu */
        }
        .map-wrapper iframe { width: 100% !important; height: 100% !important; border: 0; }
        
        @media (max-width: 768px) {
          .contact-container { margin: 60px auto; }
          .contact-grid { grid-template-columns: 1fr; gap: 40px; }
          .contact-info h1 { font-size: 1.8rem; }
          .map-wrapper { height: 220px; }
          .offices { margin-top: 10px; }
          .info-item p, .info-item a { font-size: 1.1rem; }
        }
      `}} />

      <main className="contact-container" style={{ flex: 1 }}>
        <div className="contact-grid">
          
          {/* İLETİŞİM BİLGİLERİ */}
          <div className="contact-info">
            <h1>İLETİŞİM</h1>
            <p style={{ color: '#ccc', lineHeight: '1.7', fontSize: '1.1rem', marginBottom: '40px', maxWidth: '450px', fontWeight: '500' }}>
              Mülkünüzü satmak, yatırım yapmak ya da sadece fikir almak için aşağıdaki formdan bana yazabilir ya da telefonla, e-postayla veya WhatsApp’tan ulaşabilirsiniz.
            </p>
            
            <div style={{ marginBottom: '40px' }}>
              <ContactForm source="iletisim" title="Mesaj gönderin" intro="Adınızı, telefonunuzu ve kısaca konuyu yazın; size en kısa sürede dönüş yapayım." />
            </div>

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

          {/* OFİSLER: harita + yol tarifi */}
          <div className="offices">
            {OFFICES.map((o) => (
              <div className="office" key={o.name}>
                <div className="map-wrapper">
                  <iframe title={`${o.name} ofisi haritası`} src={`https://maps.google.com/maps?q=${encodeURIComponent(o.query)}&t=&z=15&ie=UTF8&iwloc=&output=embed`} allowFullScreen="" loading="lazy" referrerPolicy="no-referrer-when-downgrade"></iframe>
                </div>
                <div className="office-info">
                  <div>
                    <b>{o.name}</b>
                    <span>{o.address}</span>
                  </div>
                  <a className="office-dir" href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(o.query)}`} target="_blank" rel="noreferrer">YOL TARİFİ AL →</a>
                </div>
              </div>
            ))}
          </div>

        </div>
      </main>
    </>
  );
}
