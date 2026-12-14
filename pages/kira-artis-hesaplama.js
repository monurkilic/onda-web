import { useState, useEffect, useMemo } from 'react';
import Head from 'next/head';
import { useRouter } from 'next/router';
import { waLink } from '../lib/whatsapp';
import { FeaturedProjects, NextStep } from '../components/Promo';
import { KIRA_ORANI } from '../data/kira';

const SITE_URL = 'https://www.monurkilic.com';

const fmt = (n, digits = 0) =>
  Number.isFinite(n) ? n.toLocaleString('tr-TR', { minimumFractionDigits: digits, maximumFractionDigits: digits }) : '-';
const fmtRate = (n) => n.toLocaleString('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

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

const EMBED_CODE = `<iframe src="${SITE_URL}/embed/kira" title="Kira Artış Hesaplama" width="100%" height="330" style="border:0;max-width:520px;display:block" loading="lazy"></iframe>
<p style="font-size:12px;margin:6px 0 0">Kaynak: <a href="${SITE_URL}/kira-artis-hesaplama">Kira artış oranı hesaplama</a> · M. Onur Kılıç</p>`;

const ORNEK_KIRALAR = [10000, 15000, 20000, 25000, 30000, 40000, 50000];

const SSS = [
  {
    q: 'Ev sahibi yasal oranın üzerinde zam yapabilir mi?',
    a: `Hayır. Türk Borçlar Kanunu'nun 344. maddesine göre konut ve çatılı işyeri kiralarında yenilenen dönemdeki artış, bir önceki kira yılının TÜFE 12 aylık ortalama değişimini geçemez. Sözleşmede daha yüksek bir oran yazsa bile aşan kısım geçersizdir.`,
  },
  {
    q: 'Hangi ayın oranı uygulanır?',
    a: `Sözleşmenin yenilendiği aydan bir önceki aya ait TÜFE verisi esas alınır. Örneğin ${KIRA_ORANI.ay} içinde yenilenen bir sözleşmede, ${KIRA_ORANI.aciklanma} tarihinde açıklanan ${KIRA_ORANI.veriAyi} verisi (%${fmtRate(KIRA_ORANI.oran)}) üst sınırdır.`,
  },
  {
    q: 'Yüzde 25 sınırı hâlâ geçerli mi?',
    a: 'Hayır. Konut kiraları için getirilen geçici %25 sınırı 1 Temmuz 2024 itibarıyla sona erdi. Bugün konut ve çatılı işyerlerinde tek yasal tavan TÜFE 12 aylık ortalamasıdır.',
  },
  {
    q: 'İşyeri kiraları için de aynı oran mı geçerli?',
    a: 'Çatılı işyerlerinde (dükkân, ofis gibi) de aynı TÜFE sınırı uygulanır. Arsa, depo gibi çatısız yerlerde ve döviz cinsinden yapılmış bazı sözleşmelerde farklı kurallar söz konusu olabilir.',
  },
  {
    q: 'Kiracı 5 yılı doldurduysa ne olur?',
    a: 'Beş yıldan uzun süren kira ilişkilerinde, beşinci yıldan sonraki yenileme döneminde kira bedeli hâkim tarafından emsal kira bedellerine göre yeniden belirlenebilir (kira tespit davası). Bu durumda TÜFE sınırı tek ölçüt olmaktan çıkar.',
  },
];

export default function KiraArtis() {
  const router = useRouter();
  const [kira, setKira] = useState(20000);
  const [oran, setOran] = useState(KIRA_ORANI.oran);
  const [kendiOran, setKendiOran] = useState(false);

  useEffect(() => {
    if (!router.isReady) return;
    const q = router.query;
    if (q.kira) setKira(parseNum(q.kira));
    if (q.oran) { setOran(parseNum(q.oran)); setKendiOran(true); }
  }, [router.isReady]); // eslint-disable-line react-hooks/exhaustive-deps

  const r = useMemo(() => {
    const artis = kira * (oran / 100);
    return { artis, yeni: kira + artis, yillikFark: artis * 12 };
  }, [kira, oran]);

  const mesaj = `Merhaba Onur Bey, kira artış hesaplayıcısını kullandım. Mevcut kira ${fmt(kira)} TL, yeni kira en fazla ${fmt(Math.round(r.yeni))} TL çıkıyor. Bir konuda bilgi almak istiyorum.`;

  const title = `${KIRA_ORANI.ay} Kira Artış Oranı: %${fmtRate(KIRA_ORANI.oran)} — Kira Zammı Hesaplama`;
  const desc = `${KIRA_ORANI.ay} kira artış üst sınırı %${fmtRate(KIRA_ORANI.oran)} (TÜFE 12 aylık ortalama). Mevcut kiranızı girin, yasal olarak en fazla ne kadar zam yapılabileceğini hemen hesaplayın.`;

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: SSS.map((s) => ({ '@type': 'Question', name: s.q, acceptedAnswer: { '@type': 'Answer', text: s.a } })),
  };

  const paylas = () => {
    const url = `${SITE_URL}/kira-artis-hesaplama?kira=${Math.round(kira)}${kendiOran ? `&oran=${oran}` : ''}`;
    try {
      if (navigator.share) { navigator.share({ title: 'Kira artış hesabı', url }); return; }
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
        <meta key="og:image" property="og:image" content={`${SITE_URL}/api/og?t=kira&ay=${encodeURIComponent(KIRA_ORANI.ay)}&oran=${encodeURIComponent(fmtRate(KIRA_ORANI.oran))}`} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta name="twitter:card" content="summary_large_image" />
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

        .ka-cta { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; }
        .ka-cta a { display: block; background: #111; border: 1px solid rgba(189,30,36,0.3); padding: 24px; text-decoration: none; color: #fff; transition: .3s; }
        .ka-cta a:hover { border-color: #bd1e24; transform: translateY(-3px); }
        .ka-cta b { display: block; font-size: 1.1rem; margin-bottom: 8px; }
        .ka-cta span { color: #aaa; font-size: 0.92rem; line-height: 1.6; }
        .ka-cta em { display: block; color: #e5484d; font-style: normal; font-weight: 800; font-size: 0.8rem; letter-spacing: 1px; margin-top: 12px; }

        .ka-embed textarea { width: 100%; min-height: 110px; background: #111; color: #ddd; border: 1px solid rgba(189,30,36,0.25); padding: 14px; font-family: ui-monospace, Menlo, monospace !important; font-size: 0.8rem; line-height: 1.5; resize: vertical; }
        .ka-embed p { color: #ccc; line-height: 1.7; margin: 0 0 16px 0; }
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
        <h1 className="ka-title">{KIRA_ORANI.ay} Kira Artış Hesaplama</h1>
        <p className="ka-lead">
          {KIRA_ORANI.ay} içinde yenilenen konut ve çatılı işyeri kira sözleşmelerinde yapılabilecek en yüksek artış
          <b> %{fmtRate(KIRA_ORANI.oran)}</b>. Mevcut kiranızı yazın, yeni kiranın yasal üst sınırını görün.
        </p>

        <div className="ka-badge">
          <div><b>%{fmtRate(KIRA_ORANI.oran)}</b><span>{KIRA_ORANI.ay} üst sınırı</span></div>
          <div><b style={{ fontSize: '1.2rem', paddingTop: '10px' }}>{KIRA_ORANI.sonraki}</b><span>Bir sonraki oran</span></div>
        </div>

        <section className="ka-card">
          <div className="ka-grid">
            <div>
              <div className="ka-group">
                <label htmlFor="kira">Mevcut aylık kira (₺)</label>
                <MoneyInput id="kira" value={kira} onChange={setKira} placeholder="Örn. 20.000" />
              </div>
              <div className="ka-group">
                <label htmlFor="oran">Artış oranı (%)</label>
                <input id="oran" type="number" step="0.01" min="0" value={oran} disabled={!kendiOran}
                  onChange={(e) => setOran(e.target.value === '' ? 0 : parseFloat(e.target.value))} />
                <label className="ka-check">
                  <input type="checkbox" checked={kendiOran} onChange={(e) => { setKendiOran(e.target.checked); if (!e.target.checked) setOran(KIRA_ORANI.oran); }} />
                  Farklı bir oran gireceğim
                </label>
                <small>
                  Varsayılan: {KIRA_ORANI.veriAyi} TÜFE 12 aylık ortalama değişimi (TÜİK, {KIRA_ORANI.aciklanma}).
                  Sözleşmenizde daha düşük bir oran yazıyorsa onu girin; yasal sınırın üzerindeki oranlar geçersizdir.
                </small>
              </div>
            </div>

            <div>
              <div className="ka-result">
                <div className="ka-row hero"><span>Yeni kira (en fazla)</span><b>{fmt(Math.round(r.yeni))} ₺</b></div>
                <div className="ka-row"><span>Aylık artış</span><b>+{fmt(Math.round(r.artis))} ₺</b></div>
                <div className="ka-row"><span>Yıllık ek ödeme</span><b>+{fmt(Math.round(r.yillikFark))} ₺</b></div>
              </div>
              <div className="ka-actions">
                <span id="kopyalandi" className="ka-copied">Link kopyalandı</span>
                <a className="ka-wa" href={waLink('kira-artis', mesaj)} target="_blank" rel="noopener">WHATSAPP'TAN SOR</a>
                <button type="button" className="ka-ghost" onClick={paylas}>HESABI PAYLAŞ</button>
              </div>
              <NextStep kaynak="kira-artis" href="/projects/ac-infinity" img={'/projects/ac-infinity/dis-cephe-aksam.jpg'} label="Kira yerine" title="Ev sahibi olmayı düşünüyor musunuz?" text="AC Infinity, Yapracık: brüt 40 m² 1+1 daireler, Temmuz 2029 anahtar teslim." />
            </div>
          </div>
        </section>

        <section className="ka-card">
          <h2 className="ka-h2">{KIRA_ORANI.ay} kira artış tablosu (%{fmtRate(KIRA_ORANI.oran)})</h2>
          <table className="ka-table">
            <thead><tr><th>Mevcut kira</th><th>Artış</th><th>Yeni kira (en fazla)</th></tr></thead>
            <tbody>
              {ORNEK_KIRALAR.map((k) => {
                const a = k * KIRA_ORANI.oran / 100;
                return <tr key={k}><td>{fmt(k)} ₺</td><td>+{fmt(Math.round(a))} ₺</td><td>{fmt(Math.round(k + a))} ₺</td></tr>;
              })}
            </tbody>
          </table>
        </section>

        <FeaturedProjects kaynak="kira-artis" />

        <section className="ka-card ka-faq">
          <h2 className="ka-h2">Sık sorulan sorular</h2>
          {SSS.map((s) => (
            <details key={s.q}><summary>{s.q}</summary><p>{s.a}</p></details>
          ))}
        </section>

        <section className="ka-card ka-embed">
          <h2 className="ka-h2">Bu hesaplayıcıyı sitenize ekleyin</h2>
          <p>Emlak ofisi, site yönetimi ya da blog sayfanızda ücretsiz kullanabilirsiniz. Oran her ay otomatik güncellenir. Aşağıdaki kodu sitenizin HTML'ine yapıştırmanız yeterli.</p>
          <textarea readOnly value={EMBED_CODE} onFocus={(e) => e.target.select()} aria-label="Gömme kodu" />
          <div className="ka-actions" style={{ maxWidth: 260 }}>
            <span id="kod-kopyalandi" className="ka-copied" style={{ right: 'auto', left: 0 }}>Kod kopyalandı</span>
            <button type="button" className="ka-ghost" onClick={() => { try { navigator.clipboard.writeText(EMBED_CODE); const el = document.getElementById('kod-kopyalandi'); if (el) { el.style.opacity = 1; setTimeout(() => { el.style.opacity = 0; }, 2000); } } catch {} }}>KODU KOPYALA</button>
          </div>
        </section>

        <section className="ka-cta">
          <a href="/valuation">
            <b>Ev sahibi misiniz?</b>
            <span>Kiranız bölgedeki emsallerin altında kalmış olabilir. Mülkünüzün güncel kira ve satış değerini ücretsiz çıkaralım.</span>
            <em>ÜCRETSİZ DEĞERLEME →</em>
          </a>
          <a href="/satis-masrafi-hesaplama">
            <b>Ev alıp satmayı mı düşünüyorsunuz?</b>
            <span>Tapu harcı, hizmet bedeli ve vergiyle birlikte alıcı ve satıcının toplam masrafını görün.</span>
            <em>SATIŞ MASRAFI HESAPLAYICI →</em>
          </a>
          <a href="/kira-getirisi-hesaplama">
            <b>Kira mı ödemeli, ev mi almalı?</b>
            <span>Bir evin net kira getirisini ve kredi taksitini hesaplayın, rakamlarla karar verin.</span>
            <em>KİRA GETİRİSİ HESAPLAYICI →</em>
          </a>
        </section>

        <p className="ka-note">
          Hesaplama genel bilgilendirme amaçlıdır, hukuki danışmanlık değildir. Oran, TÜİK'in açıkladığı TÜFE 12 aylık ortalama
          değişimine dayanır ve her ay güncellenir. Uyuşmazlık durumunda bir avukata danışmanız önerilir.
        </p>
      </main>
    </>
  );
}
