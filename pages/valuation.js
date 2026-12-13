import { trackMeta } from '../components/MetaPixel';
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
  const [step, setStep] = useState(1);
  const STEPS = ['Mülk', 'Detaylar', 'İletişim'];
  const go = (n) => { setStep(n); try { window.scrollTo({ top: 0, behavior: 'smooth' }); } catch {} };

  const handleSubmit = (e) => {
    e.preventDefault();
    // İlk iki adımda "İleri" butonu formu gönderir: tarayıcı zorunlu alanları kontrol eder, sonra sonraki adıma geçilir
    if (step < 3) { go(step + 1); return; }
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
    trackMeta('Lead', { content_name: 'degerleme-formu' });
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
        .kvkk-row a { color: #e5484d; font-weight: 700; }
        .form-hint { color: #a8a8a8; font-size: 0.78rem; text-align: center; margin-top: 14px; }
        .page-title {
          color: #e5484d !important;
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
          color: #e5484d;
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
          color: #e5484d;
          transform: translateY(-3px);
        }

        .steps { list-style: none; display: flex; gap: 10px; padding: 0; margin: 0 0 10px 0; }
        .steps li { flex: 1; display: flex; align-items: center; gap: 10px; font-size: 0.8rem; font-weight: 800; letter-spacing: 1px; text-transform: uppercase; color: #8a8a8a; padding-bottom: 12px; border-bottom: 3px solid #2a2a2a; }
        .steps li span { width: 28px; height: 28px; border-radius: 50%; display: flex; align-items: center; justify-content: center; background: #2a2a2a; color: #bbb; font-size: 0.8rem; flex-shrink: 0; }
        .steps li.on { color: #fff; border-color: #bd1e24; }
        .steps li.on span { background: #bd1e24; color: #fff; }
        .steps li.done { color: #ccc; border-color: rgba(189,30,36,0.5); }
        .steps li.done span { background: rgba(189,30,36,0.5); color: #fff; }
        .step-nav { display: flex; gap: 14px; align-items: stretch; }
        .step-nav .submit-btn { flex: 1; }
        .back-btn { margin-top: 30px; padding: 0 22px; background: transparent; border: 1px solid rgba(255,255,255,0.3); color: #fff; font-weight: 800; letter-spacing: 1px; cursor: pointer; font-size: 0.9rem; }
        .back-btn:hover { border-color: #fff; }

        @media (max-width: 768px) { 
          .steps li { font-size: 0.68rem; gap: 6px; }
          .val-page { margin: 60px auto; }
          .page-title { font-size: 2rem; }
          .val-card { padding: 30px 20px; }
          .grid-row { grid-template-columns: 1fr; gap: 0; }
        }
      `}} />

      <main className="val-page">
        <h1 className="page-title">ÜCRETSİZ DEĞERLEME</h1>
        <p className="val-subtitle">3 kısa adımda mülkünüzü anlatın, size dönüş yapayım.</p>

        <div className="val-card">
          <ol className="steps" aria-label="Form adımları">
            {STEPS.map((label, i) => (
              <li key={label} className={i + 1 === step ? 'on' : i + 1 < step ? 'done' : ''} aria-current={i + 1 === step ? 'step' : undefined}>
                <span>{i + 1 < step ? '✓' : i + 1}</span>{label}
              </li>
            ))}
          </ol>

          <form onSubmit={handleSubmit}>
            {step === 1 && (
              <>
                <div className="section-label">Mülk</div>
                <div className="grid-row">
                  <div className="form-group">
                    <label htmlFor="propertyType">MÜLK TİPİ</label>
                    <select id="propertyType" name="propertyType" value={formData.propertyType} onChange={handleChange}>
                      <option>Daire</option>
                      <option>Villa / Müstakil</option>
                      <option>Arsa / Arazi</option>
                      <option>Ticari / Ofis</option>
                      <option>Fabrika / Sanayi</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label htmlFor="purpose">ANALİZ AMACI</label>
                    <select id="purpose" name="purpose" value={formData.purpose} onChange={handleChange}>
                      <option>Satış Amaçlı</option>
                      <option>Kiralama Amaçlı</option>
                      <option>Yatırım Değerlemesi</option>
                      <option>Sadece Bilgi Edinme</option>
                    </select>
                  </div>
                </div>
                <div className="form-group">
                  <label htmlFor="location">KONUM (İLÇE / MAHALLE / SİTE ADI)</label>
                  <input id="location" type="text" name="location" required value={formData.location} placeholder="Örn: Çankaya, Beytepe, ... Sitesi" onChange={handleChange} />
                </div>
                <button type="submit" className="submit-btn">İLERİ →</button>
              </>
            )}

            {step === 2 && (
              <>
                <div className="section-label">Detaylar</div>
                <div className="grid-row">
                  <div className="form-group">
                    <label htmlFor="size">BRÜT METREKARE</label>
                    <input id="size" type="number" name="size" required value={formData.size} placeholder="Örn: 140" onChange={handleChange} />
                  </div>
                  {formData.propertyType !== 'Arsa / Arazi' && (
                    <div className="form-group">
                      <label htmlFor="roomCount">ODA SAYISI</label>
                      <input id="roomCount" type="text" name="roomCount" value={formData.roomCount} placeholder="Örn: 3+1" onChange={handleChange} />
                    </div>
                  )}
                </div>
                {formData.propertyType !== 'Arsa / Arazi' && (
                  <>
                    <div className="grid-row">
                      <div className="form-group">
                        <label htmlFor="age">BİNA YAŞI</label>
                        <input id="age" type="number" name="age" value={formData.age} placeholder="0" onChange={handleChange} />
                      </div>
                      <div className="form-group">
                        <label htmlFor="floor">BULUNDUĞU KAT / TOPLAM KAT</label>
                        <input id="floor" type="text" name="floor" value={formData.floor} placeholder="Örn: 3. Kat / 5" onChange={handleChange} />
                      </div>
                    </div>
                    <div className="grid-row">
                      <div className="form-group">
                        <label htmlFor="heating">ISINMA TİPİ</label>
                        <select id="heating" name="heating" value={formData.heating} onChange={handleChange}>
                          <option>Doğalgaz (Kombi)</option>
                          <option>Merkezi Pay Ölçer</option>
                          <option>Yerden Isıtma</option>
                          <option>Isı Pompası</option>
                          <option>Klima / Yok</option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label htmlFor="features">ÖNE ÇIKAN ÖZELLİKLER</label>
                        <input id="features" type="text" name="features" value={formData.features} placeholder="Otopark, asansör, manzara vb." onChange={handleChange} />
                      </div>
                    </div>
                  </>
                )}
                <div className="form-group">
                  <label htmlFor="notes">EKLEMEK İSTEDİĞİNİZ NOTLAR</label>
                  <textarea id="notes" name="notes" rows="3" value={formData.notes} placeholder={formData.propertyType === 'Arsa / Arazi' ? 'Ada/parsel, imar durumu, yol cephesi...' : 'Mülkünüzle ilgili eklemek istedikleriniz...'} onChange={handleChange}></textarea>
                </div>
                <div className="step-nav">
                  <button type="button" className="back-btn" onClick={() => go(1)}>← GERİ</button>
                  <button type="submit" className="submit-btn">İLERİ →</button>
                </div>
              </>
            )}

            {step === 3 && (
              <>
                <div className="section-label">İletişim</div>
                <div className="grid-row">
                  <div className="form-group">
                    <label htmlFor="name">AD SOYAD</label>
                    <input id="name" type="text" name="name" required value={formData.name} placeholder="Adınız Soyadınız" autoComplete="name" onChange={handleChange} />
                  </div>
                  <div className="form-group">
                    <label htmlFor="phone">TELEFON</label>
                    <input id="phone" type="tel" name="phone" required value={formData.phone} placeholder="05xx xxx xx xx" autoComplete="tel" onChange={handleChange} />
                  </div>
                </div>

                <label className="kvkk-row">
                  <input type="checkbox" name="kvkk" required checked={formData.kvkk} onChange={handleChange} />
                  <span>
                    Paylaştığım bilgilerin değerleme talebim için işlenmesine ilişkin <a href="/privacy-policy" target="_blank" rel="noreferrer">Gizlilik ve KVKK Aydınlatma Metni</a>’ni okudum. Talebimin WhatsApp üzerinden iletileceğini biliyorum.
                  </span>
                </label>

                <div className="step-nav">
                  <button type="button" className="back-btn" onClick={() => go(2)}>← GERİ</button>
                  <button type="submit" className="submit-btn" disabled={sending} aria-busy={sending}>{sending ? 'WHATSAPP AÇILIYOR…' : 'WHATSAPP İLE GÖNDER'}</button>
                </div>
                {sending && <p className="form-hint" role="status">WhatsApp yeni sekmede açılıyor. Mesajınız hazır, sadece "Gönder"e basmanız yeterli.</p>}
                <p className="form-hint">Butona bastığınızda bilgileriniz WhatsApp’ta hazır mesaj olarak açılır; göndermeden önce kontrol edebilirsiniz.</p>
              </>
            )}
          </form>
        </div>
      </main>
    </>
  );
}