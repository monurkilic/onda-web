import { useState } from 'react';
import { trackMeta } from './MetaPixel';

// Web3Forms: formdan gelen mesajlar hello@monurkilic.com adresine e-posta olarak gelir.
// Bu anahtar herkese açık olabilir; sadece bu adrese mesaj göndermeye yarar.
export const WEB3FORMS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY || '6802af6c-b19b-4557-9ed3-076aed4c29d4';

export default function ContactForm({ source = 'site', title, intro }) {
  const [form, setForm] = useState({ name: '', phone: '', email: '', message: '', kvkk: false, botcheck: false });
  const [state, setState] = useState('idle'); // idle | sending | ok | error

  const onChange = (e) => {
    const { name, type, value, checked } = e.target;
    setForm((f) => ({ ...f, [name]: type === 'checkbox' ? checked : value }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    if (state === 'sending' || !form.kvkk) return;
    if (form.botcheck) return; // bot tuzağı
    setState('sending');
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: `monurkilic.com – yeni mesaj (${source})`,
          from_name: 'monurkilic.com',
          'Ad Soyad': form.name,
          Telefon: form.phone,
          'E-posta': form.email || '-',
          Mesaj: form.message,
          Kaynak: source,
          replyto: form.email || undefined,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.success !== false) {
        setState('ok');
        trackMeta('Lead', { content_name: 'iletisim-formu', content_category: String(source || '') });
        setForm({ name: '', phone: '', email: '', message: '', kvkk: false, botcheck: false });
      } else {
        setState('error');
      }
    } catch {
      setState('error');
    }
  };

  return (
    <div className="cf">
      <style dangerouslySetInnerHTML={{ __html: `
        .cf { background: #1a1a1a; border: 1px solid rgba(189,30,36,0.35); border-top: 4px solid #bd1e24; padding: 28px; border-radius: 4px; font-family: 'Inter', sans-serif; }
        .cf h2 { color: #fff; font-size: 1.3rem; font-weight: 800; margin: 0 0 6px 0; letter-spacing: 0; text-transform: none; }
        .cf .cf-intro { color: #c4c4c4; font-size: 0.95rem; line-height: 1.6; margin: 0 0 20px 0; }
        .cf-row { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
        .cf label { display: block; color: #bdbdbd; font-size: 0.72rem; font-weight: 800; letter-spacing: 1.5px; text-transform: uppercase; margin-bottom: 6px; }
        .cf input[type=text], .cf input[type=tel], .cf input[type=email], .cf textarea { width: 100%; background: #111; border: 1px solid #333; color: #fff; padding: 12px 14px; font-size: 1rem; border-radius: 4px; font-family: inherit; box-sizing: border-box; }
        .cf input:focus, .cf textarea:focus { outline: none; border-color: #bd1e24; }
        .cf textarea { min-height: 110px; resize: vertical; }
        .cf .cf-field { margin-bottom: 14px; }
        .cf .cf-kvkk { display: flex; gap: 10px; align-items: flex-start; color: #c4c4c4; font-size: 0.82rem; line-height: 1.55; margin: 6px 0 18px 0; cursor: pointer; text-transform: none; letter-spacing: 0; font-weight: 500; }
        .cf .cf-kvkk input { width: 18px; height: 18px; margin-top: 2px; flex-shrink: 0; accent-color: #bd1e24; }
        .cf .cf-kvkk a { color: #e5484d; font-weight: 700; }
        .cf button { background: #bd1e24; color: #fff; border: 0; padding: 15px 34px; font-weight: 900; font-size: 0.85rem; letter-spacing: 2px; border-radius: 4px; cursor: pointer; font-family: inherit; }
        .cf button:hover { background: #a0181d; }
        .cf button[disabled] { opacity: 0.6; cursor: default; }
        .cf .cf-msg { margin-top: 14px; font-size: 0.95rem; font-weight: 600; }
        .cf .cf-ok { color: #5bd38a; }
        .cf .cf-err { color: #ff7a7f; }
        .cf .cf-hp { display: none; }
        @media (max-width: 600px) { .cf { padding: 22px; } .cf-row { grid-template-columns: 1fr; gap: 0; } .cf button { width: 100%; } }
      `}} />
      <h2>{title || 'Bana yazın'}</h2>
      <p className="cf-intro">{intro || 'Mesajınızı bırakın, en kısa sürede size dönüş yapayım.'}</p>
      {state === 'ok' ? (
        <p className="cf-msg cf-ok">Teşekkürler, mesajınız bana ulaştı. En kısa sürede dönüş yapacağım.</p>
      ) : (
        <form onSubmit={onSubmit}>
          <input type="checkbox" name="botcheck" className="cf-hp" tabIndex={-1} autoComplete="off" checked={form.botcheck} onChange={onChange} />
          <div className="cf-row">
            <div className="cf-field">
              <label htmlFor={`cf-name-${source}`}>Ad Soyad</label>
              <input id={`cf-name-${source}`} type="text" name="name" required value={form.name} onChange={onChange} autoComplete="name" />
            </div>
            <div className="cf-field">
              <label htmlFor={`cf-phone-${source}`}>Telefon</label>
              <input id={`cf-phone-${source}`} type="tel" name="phone" required value={form.phone} onChange={onChange} autoComplete="tel" />
            </div>
          </div>
          <div className="cf-field">
            <label htmlFor={`cf-email-${source}`}>E-posta (isteğe bağlı)</label>
            <input id={`cf-email-${source}`} type="email" name="email" value={form.email} onChange={onChange} autoComplete="email" />
          </div>
          <div className="cf-field">
            <label htmlFor={`cf-msg-${source}`}>Mesajınız</label>
            <textarea id={`cf-msg-${source}`} name="message" required value={form.message} onChange={onChange} />
          </div>
          <label className="cf-kvkk">
            <input type="checkbox" name="kvkk" required checked={form.kvkk} onChange={onChange} />
            <span><a href="/privacy-policy" target="_blank" rel="noopener">KVKK Aydınlatma Metni</a>’ni okudum; bilgilerimin bana dönüş yapılması amacıyla işlenmesini kabul ediyorum.</span>
          </label>
          <button type="submit" disabled={state === 'sending'}>{state === 'sending' ? 'GÖNDERİLİYOR…' : 'GÖNDER'}</button>
          {state === 'error' && <p className="cf-msg cf-err">Mesaj gönderilemedi. Lütfen tekrar deneyin ya da 0541 640 69 09’u arayın.</p>}
        </form>
      )}
    </div>
  );
}
