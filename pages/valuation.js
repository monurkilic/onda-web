import { useState } from 'react';
import Head from 'next/head';
import { waLink } from '../lib/whatsapp';

export default function Valuation() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    propertyType: 'Daire',
    purpose: 'Satış Amaçlı',
    location: '',
    size: '',
    roomCount: '',
    age: '',
    floor: '',
    heating: 'Doğalgaz (Kombi)',
    features: '',
    notes: '',
    kvkk: false
  });

  const [sending, setSending] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.kvkk || sending) return;
    setSending(true);
    setTimeout(() => setSending(false), 4000);
    const rows = [
      ['Müşteri', formData.name],
      ['Tel', formData.phone],
      ['Analiz Amacı', formData.purpose],
      null,
      ['Tip', formData.propertyType],
      ['Konum', formData.location],
      ['m² (Brüt)', formData.size],
      ['Oda', formData.roomCount],
      ['Bina Yaşı', formData.age],
      ['Bulunduğu Kat', formData.floor],
      ['Isınma', formData.heating],
      ['Ek Özellikler', formData.features],
      ['Notlar', formData.notes],
    ];
    const lines = ['*MÜLK DEĞERLEME TALEBİ*'];
    rows.forEach((r) => {
      if (r === null) { lines.push('', '*MÜLK BİLGİLERİ*'); return; }
      const v = String(r[1] || '').trim();
      if (v) lines.push(`*${r[0]}:* ${v}`);
    });
    // Tüm mesaj güvenle kodlanır; &, #, + gibi karakterler mesajı bölmez
    const url = waLink('degerleme', lines.join('\n'));
    window.open(url, '_blank', 'noopener');
  };


  const handleChange = (e) => {
    const { name, type, value, checked } = e.target;
    setFormData((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  };

  return (
    <>
      <Head>
        <title>Ücretsiz Değerleme | M. Onur Kılıç</title>
        <meta name="description" content="Mülkünüz için ücretsiz değerleme isteyin: bilgileri paylaşın, piyasa verisiyle fiyat önerisi ve satış planı hazırlayayım." />
      </Head>

      <style dangerouslySetInnerHTML={{ __html: `
        .val-page { 
          max-width: 900px; 
          margin: 120px auto; 
          padding: 0 20px; 
          font-family: 'Inter', sans-serif;
          color: #ffffff;
          -webkit-font-smoothing: antialiased;
        }

        .kvkk-row { display: flex; gap: 12px; align-items: flex-start; margin: 10px 0 25px 0; color: #ccc; font-size: 0.85rem; line-height: 1.6; cursor: pointer; }
        .kvkk-row input { width: 18px; height: 18px; margin-top: 3px; flex-shrink: 0; accent-color: #bd1e24; }
        .kvkk-row a { color: #bd1e24; font-weight: 700; }
        .form-hint { color: #a8a8a8; font-size: 0.78rem; text-align: center; margin-top: 14px; }
        .page-title {
          color: #bd1e24 !important;
          font-size: 3rem;
          font-weight: 800;
          letter-spacing: 6px;
          text-align: center;
          text-transform: uppercase;
          margin-bottom: 10px;
        }

        .val-subtitle {
          text-align: center;
          color: #ffffff;
          font-size: 1.1rem;
          font-weight: 500;
          margin-bottom: 50px;
          letter-spacing: 1px;
          opacity: 0.9;
        }

        .val-card { 
          background: #1a1a1a; 
          border: 2px solid rgba(189, 30, 36, 0.2); 
          padding: 50px;
          box-shadow: 0 20px 40px rgba(0,0,0,0.5);
        }

        .section-label {
          color: #bd1e24;
          font-size: 0.75rem;
          font-weight: 800;
          letter-spacing: 3px;
          text-transform: uppercase;
          margin: 30px 0 20px 0;
          display: flex;
          align-items: center;
          gap: 10px;
        }
        .section-label::after { content: ""; flex: 1; height: 1px; background: rgba(189, 30, 36, 0.2); }

        .form-group { margin-bottom: 25px; text-align: left; }
        .form-group label { 
          display: block; 
          color: #ffffff; 
          font-size: 0.85rem; 
          font-weight: 700;
          letter-spacing: 1px; 
          margin-bottom: 10px; 
        }

        .form-group input, .form-group select, .form-group textarea { 
          width: 100%; 
          padding: 15px; 
          background: #111111; 
          border: 1px solid rgba(189, 30, 36, 0.2); 
          color: #ffffff; 
          font-size: 1rem;
          font-weight: 500;
          outline: none;
          transition: 0.3s;
        }

        .form-group input:focus, .form-group select:focus, .form-group textarea:focus { 
          border-color: #bd1e24;
          background: #1a1a1a;
        }

        .grid-row { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }

        .submit-btn { 
          width: 100%; 
          padding: 22px; 
          background: #bd1e24; 
          color: #ffffff; 
          border: none; 
          font-size: 1.1rem;
          font-weight: 900; 
          cursor: pointer; 
          letter-spacing: 3px; 
          transition: 0.4s; 
          margin-top: 30px;
          text-transform: uppercase;
        }

        .submit-btn:disabled { opacity: 0.75; cursor: wait; }
        .submit-btn:hover { 
          background: #ffffff; 
          color: #bd1e24;
          transform: translateY(-3px);
        }

        @media (max-width: 768px) { 
          .val-page { margin: 60px auto; }
          .page-title { font-size: 2rem; }
          .val-card { padding: 30px 20px; }
          .grid-row { grid-template-columns: 1fr; gap: 0; }
        }
      `}} />

      <main className="val-page">
        <h1 className="page-title">ÜCRETSİZ DEĞERLEME</h1>
        <p className="val-subtitle">Ücretsiz değerleme için mülkünüzün bilgilerini paylaşın, size dönüş yapayım.</p>

        <div className="val-card">
          <form onSubmit={handleSubmit}>
            
            <div className="section-label">İletişim Bilgileri</div>
            <div className="grid-row">
              <div className="form-group">
                <label>AD SOYAD</label>
                <input type="text" name="name" required placeholder="Adınız Soyadınız" onChange={handleChange} />
              </div>
              <div className="form-group">
                <label>TELEFON</label>
                <input type="tel" name="phone" required placeholder="0541..." onChange={handleChange} />
              </div>
            </div>

            <div className="section-label">Mülk Temel Bilgileri</div>
            <div className="grid-row">
              <div className="form-group">
                <label>MÜLK TİPİ</label>
                <select name="propertyType" onChange={handleChange}>
                  <option>Daire</option>
                  <option>Villa / Müstakil</option>
                  <option>Arsa / Arazi</option>
                  <option>Ticari / Ofis</option>
                  <option>Fabrika / Sanayi</option>
                </select>
              </div>
              <div className="form-group">
                <label>ANALİZ AMACI</label>
                <select name="purpose" onChange={handleChange}>
                  <option>Satış Amaçlı</option>
                  <option>Kiralama Amaçlı</option>
                  <option>Yatırım Değerlemesi</option>
                  <option>Sadece Bilgi Edinme</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label>KONUM (İLÇE / MAHALLE / SİTE ADI)</label>
              <input type="text" name="location" required placeholder="Örn: Ankara, Çankaya, Beytepe veya Bodrum, Ortakent" onChange={handleChange} />
            </div>

            <div className="grid-row">
              <div className="form-group">
                <label>BRÜT METREKARE</label>
                <input type="number" name="size" required placeholder="250" onChange={handleChange} />
              </div>
              <div className="form-group">
                <label>ODA SAYISI</label>
                <input type="text" name="roomCount" placeholder="Örn: 4+1" onChange={handleChange} />
              </div>
            </div>

            <div className="section-label">Teknik Detaylar</div>
            <div className="grid-row">
              <div className="form-group">
                <label>BİNA YAŞI</label>
                <input type="number" name="age" placeholder="0" onChange={handleChange} />
              </div>
              <div className="form-group">
                <label>BULUNDUĞU KAT / TOPLAM KAT</label>
                <input type="text" name="floor" placeholder="Örn: 3. Kat / 5" onChange={handleChange} />
              </div>
            </div>

            <div className="grid-row">
              <div className="form-group">
                <label>ISINMA TİPİ</label>
                <select name="heating" onChange={handleChange}>
                  <option>Doğalgaz (Kombi)</option>
                  <option>Merkezi Pay Ölçer</option>
                  <option>Yerden Isıtma</option>
                  <option>Isı Pompası</option>
                  <option>Klima / Yok</option>
                </select>
              </div>
              <div className="form-group">
                <label>ÖNE ÇIKAN ÖZELLİKLER</label>
                <input type="text" name="features" placeholder="Havuz, Akıllı Ev, Deniz Manzarası vb." onChange={handleChange} />
              </div>
            </div>

            <div className="form-group">
              <label>EKLEMEK İSTEDİĞİNİZ NOTLAR</label>
              <textarea name="notes" rows="3" placeholder="Mülkünüzle ilgili eklemek istedikleriniz..." onChange={handleChange}></textarea>
            </div>

            <label className="kvkk-row">
              <input type="checkbox" name="kvkk" required checked={formData.kvkk} onChange={handleChange} />
              <span>
                Paylaştığım bilgilerin değerleme talebim için işlenmesine ilişkin <a href="/privacy-policy" target="_blank" rel="noreferrer">Gizlilik ve KVKK Aydınlatma Metni</a>’ni okudum. Talebimin WhatsApp üzerinden iletileceğini biliyorum.
              </span>
            </label>

            <button type="submit" className="submit-btn" disabled={sending} aria-busy={sending}>{sending ? 'WHATSAPP AÇILIYOR…' : 'TALEBİ WHATSAPP İLE GÖNDER'}</button>
            {sending && <p className="form-hint" role="status">WhatsApp yeni sekmede açılıyor. Mesajınız hazır, sadece "Gönder"e basmanız yeterli.</p>}
            <p className="form-hint">Butona bastığınızda bilgileriniz WhatsApp’ta hazır mesaj olarak açılır; göndermeden önce kontrol edebilirsiniz.</p>
          </form>
        </div>
      </main>
    </>
  );
}