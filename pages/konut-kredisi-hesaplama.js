import { useState, useEffect, useMemo } from 'react';
import Head from 'next/head';
import { useRouter } from 'next/router';
import { waLink } from '../lib/whatsapp';
import { FeaturedProjects, NextStep } from '../components/Promo';

const SITE_URL = 'https://www.monurkilic.com';
const VADELER = [12, 24, 36, 48, 60, 72, 84, 96, 108, 120];

const fmt = (n, digits = 0) =>
  Number.isFinite(n) ? n.toLocaleString('tr-TR', { minimumFractionDigits: digits, maximumFractionDigits: digits }) : '-';

const parseNum = (str) => {
  if (typeof str === 'number') return str;
  const cleaned = String(str).replace(/\./g, '').replace(',', '.').replace(/[^\d.]/g, '');
  const n = parseFloat(cleaned);
  return Number.isFinite(n) ? n : 0;
};

function MoneyInput({ value, onChange, ...rest }) {
  return (
    <input type="text" inputMode="numeric" value={value ? fmt(value) : ''} onChange={(e) => onChange(parseNum(e.target.value))} {...rest} />
  );
}

const SSS = [
  { q: 'Konut kredisi taksiti nasıl hesaplanır?', a: 'Eşit taksitli kredilerde aylık taksit; kredi tutarı, aylık faiz oranı ve vadeye göre anüite formülüyle hesaplanır. İlk taksitlerde ödemenin büyük kısmı faize, son taksitlerde ise anaparaya gider.' },
  { q: 'Konut kredisinde BSMV ve KKDF var mı?', a: 'Hayır. Konut kredilerinde BSMV ve KKDF alınmaz; bu yüzden bankanın açıkladığı aylık faiz oranı doğrudan taksite yansır. Ekspertiz ücreti, dosya masrafı ve zorunlu sigortalar ayrıca ödenir.' },
  { q: 'Ne kadar kredi çekebilirim?', a: 'Kullanılabilecek tutar; evin ekspertiz değerine, enerji sınıfına, ilk ev olup olmamasına ve gelirinize göre bankanın ve düzenlemelerin belirlediği oranlarla sınırlıdır. Kesin tutarı bankanız ekspertiz sonrası söyler.' },
  { q: 'Kredi masrafları nelerdir?', a: 'Genelde ekspertiz ücreti, kredi tahsis ücreti, ipotek tesis ücreti ile DASK ve konut sigortası ödenir. Tapu harcı ve hizmet bedeli de alım sırasında ayrıca çıkar; bunları satış masrafı hesaplayıcısında görebilirsiniz.' },
];

export default function KonutKredisi() {
  const router = useRouter();
  const [fiyat, setFiyat] = useState(5000000);
  const [pesinat, setPesinat] = useState(2000000);
  const [faiz, setFaiz] = useState(2.5);
  const [vade, setVade] = useState(120);

  useEffect(() => {
    if (!router.isReady) return;
    const q = router.query;
    if (q.fiyat) setFiyat(parseNum(q.fiyat));
    if (q.pesinat) setPesinat(parseNum(q.pesinat));
    if (q.faiz) setFaiz(parseFloat(String(q.faiz).replace(',', '.')) || 0);
    if (q.vade) setVade(parseInt(q.vade, 10) || 120);
  }, [router.isReady]); // eslint-disable-line react-hooks/exhaustive-deps

  const kredi = Math.max(fiyat - pesinat, 0);

  const r = useMemo(() => {
    const i = faiz / 100;
    const n = vade;
    if (!(kredi > 0) || !(n > 0)) return { taksit: 0, toplam: 0, faizToplam: 0, yillar: [] };
    const taksit = i > 0 ? (kredi * i * Math.pow(1 + i, n)) / (Math.pow(1 + i, n) - 1) : kredi / n;
    // Yıl yıl anapara / faiz dağılımı
    const yillar = [];
    let kalan = kredi;
    for (let y = 0; y < Math.ceil(n / 12); y++) {
      let ana = 0, fz = 0;
      for (let m = 0; m < 12 && y * 12 + m < n; m++) {
        const f = kalan * i;
        fz += f; ana += taksit - f; kalan -= taksit - f;
      }
      yillar.push({ yil: y + 1, ana, fz, kalan: Math.max(kalan, 0) });
    }
    return { taksit, toplam: taksit * n, faizToplam: taksit * n - kredi, yillar };
  }, [kredi, faiz, vade]);

  const mesaj = `Merhaba Onur Bey, konut kredisi hesaplayıcısını kullandım. ${fmt(fiyat)} TL'lik ev, ${fmt(kredi)} TL kredi, ${vade} ay vade için aylık taksit yaklaşık ${fmt(Math.round(r.taksit))} TL çıkıyor. Bu konuda görüşmek istiyorum.`;

  const title = 'Konut Kredisi Hesaplama: Aylık Taksit ve Toplam Geri Ödeme';
  const desc = 'Ev fiyatı, peşinat, aylık faiz oranı ve vadeyi girin; konut kredisinin aylık taksitini, toplam geri ödemesini ve yıl yıl anapara-faiz dağılımını görün.';

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: SSS.map((s) => ({ '@type': 'Question', name: s.q, acceptedAnswer: { '@type': 'Answer', text: s.a } })),
  };

  const paylas = () => {
    const url = `${SITE_URL}/konut-kredisi-hesaplama?fiyat=${Math.round(fiyat)}&pesinat=${Math.round(pesinat)}&faiz=${faiz}&vade=${vade}`;
    try {
      if (navigator.share) { navigator.share({ title: 'Konut kredisi hesabı', url }); return; }
      navigator.clipboard.writeText(url);
      const el = document.getElementById('kopyalandi'); if (el) { el.style.opacity = 1; setTimeout(() => { el.style.opacity = 0; }, 2000); }
    } catch {}
  };

  return (
    <>
      <Head>
        <title>{title}</title>
        <meta name="description" content={desc} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={desc} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      </Head>

      <style dangerouslySetInnerHTML={{ __html: `
        .ka-page { max-width: 1000px; margin: 120px auto; padding: 0 20px; color: #fff; }
        .ka-title { color: #e5484d; font-size: 2.6rem; font-weight: 800; letter-spacing: 3px; text-transform: uppercase; text-align: center; margin: 0 0 18px 0; }
        .ka-lead { text-align: center; color: #ccc; max-width: 720px; margin: 0 auto 40px auto; line-height: 1.7; font-weight: 500; }
        .ka-badge { display: flex; justify-content: center; gap: 14px; flex-wrap: wrap; margin-bottom: 45px; }
        .ka-badge div { background: #1a1a1a; border: 1px solid rgba(189,30,36,0.35); padding: 16px 24px; text-align: center; }
        .ka-badge b { display: block; font-size: 2rem; color: #fff; font-weight: 900; }
        .ka-badge span { font-size: 0.72rem; letter-spacing: 1.5px; color: #aaa; text-transform: uppercase; font-weight: 800; }

        .ka-card { background: #1a1a1a; border: 2px solid rgba(189,30,36,0.15); padding: 40px; margin-bottom: 40px; }
        .ka-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 40px; align-items: start; }
        .ka-group { margin-bottom: 22px; }
        .ka-group label { display: block; font-size: 0.72rem; font-weight: 800; letter-spacing: 1.5px; margin-bottom: 9px; text-transform: uppercase; }
        .ka-group small { display: block; color: #a8a8a8; font-size: 0.75rem; margin-top: 6px; line-height: 1.5; }
        .ka-group input[type=text], .ka-group input[type=number] { width: 100%; padding: 14px; background: #111; border: 1px solid rgba(189,30,36,0.25); color: #fff; font-size: 1.15rem; font-weight: 700; outline: none; border-radius: 2px; }
        .ka-group input:focus { border-color: #bd1e24; }
        .ka-group input:disabled { opacity: 0.6; }
        .ka-check { display: flex; gap: 10px; align-items: center; font-size: 0.85rem; color: #ccc; cursor: pointer; margin-top: 10px; }

        .ka-result { background: #bd1e24; padding: 28px; }
        .ka-row { display: flex; justify-content: space-between; align-items: center; gap: 15px; border-bottom: 1px solid rgba(255,255,255,0.2); padding-bottom: 12px; margin-bottom: 14px; }
        .ka-row:last-child { border: 0; margin: 0; padding: 0; }
        .ka-row span { font-size: 0.8rem; font-weight: 800; letter-spacing: 1px; text-transform: uppercase; }
        .ka-row b { font-size: 1.5rem; font-weight: 900; white-space: nowrap; }
        .ka-row.hero b { font-size: 2.3rem; }
        .ka-actions { display: flex; gap: 12px; margin-top: 18px; flex-wrap: wrap; position: relative; }
        .ka-wa { flex: 1; min-width: 200px; text-align: center; background: #25D366; color: #fff; padding: 15px; text-decoration: none; font-weight: 800; letter-spacing: 1px; font-size: 0.85rem; border-radius: 4px; }
        .ka-ghost { flex: 1; min-width: 150px; background: transparent; border: 1px solid #fff; color: #fff; padding: 15px; font-weight: 800; letter-spacing: 1px; font-size: 0.85rem; border-radius: 4px; cursor: pointer; }
        .ka-copied { position: absolute; right: 0; top: -28px; font-size: 0.8rem; font-weight: 700; opacity: 0; transition: opacity .3s; }

        .ka-h2 { color: #e5484d; font-size: 1.4rem; font-weight: 800; letter-spacing: 1px; margin: 0 0 22px 0; border-left: 5px solid #bd1e24; padding-left: 16px; }
        .ka-table { width: 100%; border-collapse: collapse; font-size: 0.98rem; }
        .ka-table th { text-align: left; font-size: 0.72rem; letter-spacing: 1.5px; text-transform: uppercase; color: #aaa; padding: 10px 12px; border-bottom: 1px solid rgba(189,30,36,0.35); }
        .ka-table td { padding: 12px; border-bottom: 1px solid rgba(255,255,255,0.07); }
        .ka-table td:last-child { font-weight: 800; }

        .ka-faq details { border-bottom: 1px solid rgba(255,255,255,0.08); padding: 16px 0; }
        .ka-faq summary { cursor: pointer; font-weight: 700; font-size: 1.05rem; }
        .ka-faq p { color: #ccc; line-height: 1.75; margin: 12px 0 0 0; }

        .ka-cta { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
        .ka-cta a { display: block; background: #111; border: 1px solid rgba(189,30,36,0.3); padding: 24px; text-decoration: none; color: #fff; transition: .3s; }
        .ka-cta a:hover { border-color: #bd1e24; transform: translateY(-3px); }
        .ka-cta b { display: block; font-size: 1.1rem; margin-bottom: 8px; }
        .ka-cta span { color: #aaa; font-size: 0.92rem; line-height: 1.6; }
        .ka-cta em { display: block; color: #e5484d; font-style: normal; font-weight: 800; font-size: 0.8rem; letter-spacing: 1px; margin-top: 12px; }

        .ka-note { font-size: 0.75rem; color: #a8a8a8; text-align: center; line-height: 1.8; max-width: 800px; margin: 10px auto 0 auto; }

        @media (max-width: 800px) {
          .ka-page { margin: 60px auto; }
          .ka-title { font-size: 1.7rem; letter-spacing: 1.5px; }
          .ka-grid, .ka-cta { grid-template-columns: 1fr; gap: 24px; }
          .ka-card { padding: 26px 18px; }
          .ka-row.hero b { font-size: 1.8rem; }
        }
      `}} />

      <main className="ka-page">
        <h1 className="ka-title">Konut Kredisi Hesaplama</h1>
        <p className="ka-lead">
          Evin fiyatını, peşinatınızı ve bankanın aylık faiz oranını yazın. Aylık taksiti, toplamda ne kadar geri ödeyeceğinizi
          ve borcun yıllar içinde nasıl azaldığını görün.
        </p>

        <section className="ka-card">
          <div className="ka-grid">
            <div>
              <div className="ka-group">
                <label htmlFor="fiyat">Ev fiyatı (₺)</label>
                <MoneyInput id="fiyat" value={fiyat} onChange={setFiyat} />
              </div>
              <div className="ka-group">
                <label htmlFor="pesinat">Peşinat (₺)</label>
                <MoneyInput id="pesinat" value={pesinat} onChange={setPesinat} />
                <small>Kredi tutarı: <b>{fmt(kredi)} ₺</b> ({fiyat > 0 ? `%${fmt((kredi / fiyat) * 100)}` : '-'} kredi oranı)</small>
              </div>
              <div className="ka-group">
                <label htmlFor="faiz">Aylık faiz oranı (%)</label>
                <input id="faiz" type="number" step="0.01" min="0" value={faiz} onChange={(e) => setFaiz(e.target.value === '' ? 0 : parseFloat(e.target.value))} />
                <small>Bankanızın size verdiği aylık oranı yazın. Oranlar bankaya, vadeye ve kampanyaya göre değişir.</small>
              </div>
              <div className="ka-group">
                <label htmlFor="vade">Vade</label>
                <select id="vade" value={vade} onChange={(e) => setVade(parseInt(e.target.value, 10))} style={{ width: '100%', padding: 14, background: '#111', border: '1px solid rgba(189,30,36,0.25)', color: '#fff', fontSize: '1.1rem', fontWeight: 700 }}>
                  {VADELER.map((v) => <option key={v} value={v}>{v} ay ({v / 12} yıl)</option>)}
                </select>
              </div>
            </div>

            <div>
              <div className="ka-result">
                <div className="ka-row hero"><span>Aylık taksit</span><b>{fmt(Math.round(r.taksit))} ₺</b></div>
                <div className="ka-row"><span>Toplam geri ödeme</span><b>{fmt(Math.round(r.toplam))} ₺</b></div>
                <div className="ka-row"><span>Toplam faiz</span><b>{fmt(Math.round(r.faizToplam))} ₺</b></div>
              </div>
              <div className="ka-actions">
                <span id="kopyalandi" className="ka-copied">Link kopyalandı</span>
                <a className="ka-wa" href={waLink('konut-kredisi', mesaj)} target="_blank" rel="noopener">WHATSAPP'TAN SOR</a>
                <button type="button" className="ka-ghost" onClick={paylas}>HESABI PAYLAŞ</button>
              </div>
              <NextStep kaynak="konut-kredisi" href="/projects/ac-infinity" img={'/projects/ac-infinity/dis-cephe-aksam.jpg'} label="Örnek proje" title="AC Infinity · Yapracık’ta 1+1 daireler" text="Brüt 40 m², tamamı balkonlu · Temmuz 2029 anahtar teslim. Güncel fiyat ve ödeme planı için proje sayfasına göz atın." />
            </div>
          </div>
        </section>

        {r.yillar.length > 0 && (
          <section className="ka-card">
            <h2 className="ka-h2">Yıl yıl ödeme planı</h2>
            <div style={{ overflowX: 'auto' }}>
              <table className="ka-table">
                <thead><tr><th>Yıl</th><th>Anapara</th><th>Faiz</th><th>Kalan borç</th></tr></thead>
                <tbody>
                  {r.yillar.map((y) => (
                    <tr key={y.yil}><td>{y.yil}. yıl</td><td>{fmt(Math.round(y.ana))} ₺</td><td>{fmt(Math.round(y.fz))} ₺</td><td>{fmt(Math.round(y.kalan))} ₺</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        <FeaturedProjects kaynak="konut-kredisi" />

        <section className="ka-card ka-faq">
          <h2 className="ka-h2">Sık sorulan sorular</h2>
          {SSS.map((s) => (
            <details key={s.q}><summary>{s.q}</summary><p>{s.a}</p></details>
          ))}
        </section>

        <section className="ka-cta">
          <a href="/satis-masrafi-hesaplama">
            <b>Kredinin dışında ne ödeyeceğim?</b>
            <span>Tapu harcı, hizmet bedeli ve döner sermayeyle alımın toplam maliyetini görün.</span>
            <em>SATIŞ MASRAFI HESAPLAYICI →</em>
          </a>
          <a href="/kira-getirisi-hesaplama">
            <b>Yatırım için mi alıyorsunuz?</b>
            <span>Evin net kira getirisini ve kendini kaç yılda amorti edeceğini hesaplayın.</span>
            <em>KİRA GETİRİSİ HESAPLAYICI →</em>
          </a>
        </section>

        <p className="ka-note">
          Hesaplama eşit taksitli kredi varsayımıyla yapılan bir tahmindir; banka teklifi değildir, genel bilgilendirme amaçlıdır.
          Ekspertiz, tahsis, ipotek ve sigorta masrafları dahil değildir. Kesin taksit için bankanızın ödeme planını esas alın.
        </p>
      </main>
    </>
  );
}
