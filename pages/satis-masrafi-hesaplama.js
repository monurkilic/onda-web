import { useState, useEffect, useMemo } from 'react';
import Head from 'next/head';
import { useRouter } from 'next/router';
import { waLink } from '../lib/whatsapp';
import { FeaturedProjects, NextStep } from '../components/Promo';
import { MASRAF_2026 as M, gelirVergisi } from '../data/masraf';

const SITE_URL = 'https://www.monurkilic.com';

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
  {
    q: 'Tapu harcını kim öder?',
    a: `Tapu harcı satış bedelinin toplam %${M.tapuHarci * 2}'üdür: alıcı %${M.tapuHarci}, satıcı %${M.tapuHarci} öder. Taraflar aralarında anlaşarak tamamını tek tarafa yükleyebilir. Harç, tapuda beyan edilen gerçek satış bedeli üzerinden hesaplanır.`,
  },
  {
    q: 'Tapuda düşük bedel göstermek mantıklı mı?',
    a: 'Hayır. Gerçek bedelin altında beyan, vergi ziyaı cezası ve gecikme faizi riskini doğurur. Ayrıca alıcı ileride satarken alış bedeli düşük göründüğü için daha yüksek değer artış kazancı vergisi ödeyebilir.',
  },
  {
    q: 'Emlakçı komisyonu (hizmet bedeli) en fazla ne kadar?',
    a: `Taşınmaz Ticareti Hakkında Yönetmelik'e göre alım satımda hizmet bedeli satış bedelinin KDV hariç %4'ünü aşamaz ve aksi kararlaştırılmadıkça alıcı ile satıcı arasında eşit paylaşılır. Yani taraf başına en fazla %2 + KDV.`,
  },
  {
    q: 'Değer artış kazancı vergisi ne zaman çıkar?',
    a: `Satın aldığınız bir gayrimenkulü 5 tam yıl dolmadan satarsanız, kazancınızın ${M.yil} için ${fmt(M.daiIstisna)} TL'yi aşan kısmı gelir vergisine tabidir. 5 yılı doldurduysanız ya da mülk miras veya bağışla geldiyse bu vergi çıkmaz. Beyanname satışı izleyen yılın Mart ayında verilir.`,
  },
  {
    q: 'Bu hesaplama kesin mi?',
    a: 'Hayır, yaklaşık bir tahmindir. Döner sermaye ücreti ilçeye göre değişir. Değer artış kazancında alış bedeli belirli koşullarda Yİ-ÜFE ile endekslenebilir ve bu, vergiyi düşürür. Kesin tutar için tapu müdürlüğüne ve bir mali müşavire danışın.',
  },
];

export default function SatisMasrafi() {
  const router = useRouter();
  const [bedel, setBedel] = useState(5000000);
  const [komisyon, setKomisyon] = useState(M.komisyonTavan);
  const [doner, setDoner] = useState(M.donerSermaye);
  const [besYil, setBesYil] = useState(true);
  const [alis, setAlis] = useState(3500000);

  useEffect(() => {
    if (!router.isReady) return;
    const q = router.query;
    if (q.bedel) setBedel(parseNum(q.bedel));
    if (q.alis) { setAlis(parseNum(q.alis)); setBesYil(false); }
  }, [router.isReady]); // eslint-disable-line react-hooks/exhaustive-deps

  const r = useMemo(() => {
    const harc = bedel * (M.tapuHarci / 100);
    const kom = bedel * (komisyon / 100) * (1 + M.kdv / 100);
    let kazanc = 0, matrah = 0, vergi = 0;
    if (!besYil) {
      kazanc = Math.max(bedel - alis - harc - kom, 0);
      matrah = Math.max(kazanc - M.daiIstisna, 0);
      vergi = gelirVergisi(matrah);
    }
    const saticiToplam = harc + kom + vergi;
    const aliciToplam = harc + kom + doner;
    return { harc, kom, kazanc, matrah, vergi, saticiToplam, aliciToplam, net: bedel - saticiToplam, maliyet: bedel + aliciToplam };
  }, [bedel, komisyon, doner, besYil, alis]);

  const mesaj = `Merhaba Onur Bey, satış masrafı hesaplayıcısını kullandım. ${fmt(bedel)} TL'lik bir satış için masrafları konuşmak istiyorum.`;

  const title = `Ev Satış Masrafı Hesaplama ${M.yil}: Tapu Harcı, Komisyon, Vergi`;
  const desc = `${M.yil} tapu harcı (%${M.tapuHarci}+%${M.tapuHarci}), emlak komisyonu, döner sermaye ve değer artış kazancı vergisi. Satış bedelini girin; alıcının ve satıcının ödeyeceği toplam masrafı, satıcının eline geçecek net tutarı görün.`;

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: SSS.map((s) => ({ '@type': 'Question', name: s.q, acceptedAnswer: { '@type': 'Answer', text: s.a } })),
  };

  const paylas = () => {
    const url = `${SITE_URL}/satis-masrafi-hesaplama?bedel=${Math.round(bedel)}${besYil ? '' : `&alis=${Math.round(alis)}`}`;
    try {
      if (navigator.share) { navigator.share({ title: 'Satış masrafı hesabı', url }); return; }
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
        <meta key="og:image" property="og:image" content={`${SITE_URL}/api/og?t=masraf&y=${M.yil}`} />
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

        .ka-note { font-size: 0.75rem; color: #a8a8a8; text-align: center; line-height: 1.8; max-width: 800px; margin: 10px auto 0 auto; }

        @media (max-width: 800px) {
          .ka-page { margin: 60px auto; }
          .ka-title { font-size: 1.7rem; letter-spacing: 1.5px; }
          .ka-grid, .ka-cta { grid-template-columns: 1fr; gap: 24px; }
          .ka-card { padding: 26px 18px; }
          .ka-row.hero b { font-size: 1.8rem; }
        }
      `}} />
      <style dangerouslySetInnerHTML={{ __html: `
        .sm-side { background: #111; border: 1px solid rgba(189,30,36,0.3); padding: 22px; margin-bottom: 16px; }
        .sm-side h3 { margin: 0 0 14px 0; font-size: 0.8rem; letter-spacing: 1.5px; color: #e5484d; text-transform: uppercase; font-weight: 800; }
        .sm-line { display: flex; justify-content: space-between; gap: 12px; padding: 7px 0; font-size: 0.95rem; color: #ddd; border-bottom: 1px solid rgba(255,255,255,0.06); }
        .sm-line b { color: #fff; white-space: nowrap; }
        .sm-line.total { border: 0; padding-top: 12px; font-weight: 800; color: #fff; }
        .sm-line.total b { font-size: 1.2rem; }
      `}} />

      <main className="ka-page">
        <h1 className="ka-title">Satış Masrafı Hesaplama</h1>
        <p className="ka-lead">
          Ev, arsa ya da dükkân satarken tapu harcı, emlak hizmet bedeli, döner sermaye ve gerekiyorsa değer artış kazancı vergisi çıkar.
          Satış bedelini yazın; alıcının ve satıcının ne ödeyeceğini, satıcının eline ne geçeceğini görün.
        </p>

        <div className="ka-badge">
          <div><b>%{M.tapuHarci} + %{M.tapuHarci}</b><span>Tapu harcı</span></div>
          <div><b>%{M.komisyonTavan} + KDV</b><span>Taraf başı hizmet bedeli tavanı</span></div>
          <div><b>{fmt(M.daiIstisna)} ₺</b><span>{M.yil} vergi istisnası</span></div>
        </div>

        <section className="ka-card">
          <div className="ka-grid">
            <div>
              <div className="ka-group">
                <label htmlFor="bedel">Satış bedeli (₺)</label>
                <MoneyInput id="bedel" value={bedel} onChange={setBedel} placeholder="Örn. 5.000.000" />
                <small>Tapuda beyan edilecek gerçek satış bedeli.</small>
              </div>
              <div className="ka-group">
                <label htmlFor="komisyon">Hizmet bedeli, taraf başına (%)</label>
                <input id="komisyon" type="number" step="0.1" min="0" max={M.komisyonTavan} value={komisyon}
                  onChange={(e) => setKomisyon(e.target.value === '' ? 0 : Math.min(parseFloat(e.target.value), M.komisyonTavan))} />
                <small>Yasal tavan %{M.komisyonTavan} + KDV. Emlakçı olmadan satıyorsanız 0 yazın.</small>
              </div>
              <div className="ka-group">
                <label htmlFor="doner">Döner sermaye ücreti (₺)</label>
                <MoneyInput id="doner" value={doner} onChange={setDoner} />
                <small>Yaklaşık tutar; il ve ilçeye göre değişir. Kesin tutarı e-Devlet'te "Tapu Harç ve Döner Sermaye Sorgulama" ekranından görebilirsiniz. Genelde alıcı öder.</small>
              </div>
              <div className="ka-group">
                <label className="ka-check" style={{ marginTop: 0 }}>
                  <input type="checkbox" checked={besYil} onChange={(e) => setBesYil(e.target.checked)} />
                  Mülk 5 yıldan uzun süredir satıcıda (ya da miras / bağışla geldi)
                </label>
              </div>
              {!besYil && (
                <div className="ka-group">
                  <label htmlFor="alis">Satıcının alış bedeli (₺)</label>
                  <MoneyInput id="alis" value={alis} onChange={setAlis} />
                  <small>Tapudaki alış bedeli. Hesaplama endekslemesiz yapılır; Yİ-ÜFE endekslemesi uygulanabiliyorsa vergi daha düşük çıkar.</small>
                </div>
              )}
            </div>

            <div>
              <div className="sm-side">
                <h3>Satıcı öder</h3>
                <div className="sm-line"><span>Tapu harcı (%{M.tapuHarci})</span><b>{fmt(Math.round(r.harc))} ₺</b></div>
                <div className="sm-line"><span>Hizmet bedeli + KDV</span><b>{fmt(Math.round(r.kom))} ₺</b></div>
                {!besYil && <div className="sm-line"><span>Değer artış kazancı vergisi (tahmini)</span><b>{fmt(Math.round(r.vergi))} ₺</b></div>}
                <div className="sm-line total"><span>Toplam</span><b>{fmt(Math.round(r.saticiToplam))} ₺</b></div>
              </div>
              <div className="sm-side">
                <h3>Alıcı öder</h3>
                <div className="sm-line"><span>Tapu harcı (%{M.tapuHarci})</span><b>{fmt(Math.round(r.harc))} ₺</b></div>
                <div className="sm-line"><span>Hizmet bedeli + KDV</span><b>{fmt(Math.round(r.kom))} ₺</b></div>
                <div className="sm-line"><span>Döner sermaye</span><b>{fmt(Math.round(doner))} ₺</b></div>
                <div className="sm-line total"><span>Toplam</span><b>{fmt(Math.round(r.aliciToplam))} ₺</b></div>
              </div>
              <div className="ka-result">
                <div className="ka-row hero"><span>Satıcının eline geçen</span><b>{fmt(Math.round(r.net))} ₺</b></div>
                <div className="ka-row"><span>Alıcının toplam maliyeti</span><b>{fmt(Math.round(r.maliyet))} ₺</b></div>
              </div>
              <div className="ka-actions">
                <span id="kopyalandi" className="ka-copied">Link kopyalandı</span>
                <a className="ka-wa" href={waLink('satis-masrafi', mesaj)} target="_blank" rel="noopener">WHATSAPP'TAN SOR</a>
                <button type="button" className="ka-ghost" onClick={paylas}>HESABI PAYLAŞ</button>
              </div>
              <NextStep kaynak="satis-masrafi" href="/valuation" label="Sonraki adım" title="Satış fiyatınız emsallere uygun mu?" text="Mülkünüzün bölgedeki güncel değerini ücretsiz çıkaralım; doğru fiyat satışı hızlandırır." />
            </div>
          </div>
        </section>

        {!besYil && (
          <section className="ka-card">
            <h2 className="ka-h2">Değer artış kazancı vergisi nasıl hesaplandı?</h2>
            <table className="ka-table">
              <tbody>
                <tr><td>Satış bedeli − alış bedeli − satıcı harcı ve hizmet bedeli</td><td>{fmt(Math.round(r.kazanc))} ₺</td></tr>
                <tr><td>{M.yil} istisnası</td><td>−{fmt(M.daiIstisna)} ₺</td></tr>
                <tr><td>Vergiye tabi tutar (matrah)</td><td>{fmt(Math.round(r.matrah))} ₺</td></tr>
                <tr><td>Gelir vergisi ({M.yil} tarifesi, %15–%40)</td><td>{fmt(Math.round(r.vergi))} ₺</td></tr>
              </tbody>
            </table>
          </section>
        )}

        <p className="ka-note" style={{ margin: '0 0 24px' }}>
          📌 Yeni yılda neler değişiyor? <a href="/blog/2027-tapu-masraflari" style={{ color: '#e5484d' }}>2027'de tapu masrafları nasıl değişecek →</a>
        </p>

        <FeaturedProjects kaynak="satis-masrafi" sub="Alım düşünüyorsanız satıştaki projelerden ikisi; detaylar proje sayfalarında." />

        <section className="ka-card ka-faq">
          <h2 className="ka-h2">Sık sorulan sorular</h2>
          {SSS.map((s) => (
            <details key={s.q}><summary>{s.q}</summary><p>{s.a}</p></details>
          ))}
        </section>

        <section className="ka-cta">
          <a href="/valuation">
            <b>Satmadan önce doğru fiyatı bilin</b>
            <span>Mülkünüzün bölgedeki emsallere göre güncel değerini ücretsiz çıkaralım.</span>
            <em>ÜCRETSİZ DEĞERLEME →</em>
          </a>
          <a href="/konut-kredisi-hesaplama">
            <b>Krediyle mi alacaksınız?</b>
            <span>Aylık taksiti, toplam geri ödemeyi ve yıl yıl kalan borcu hesaplayın.</span>
            <em>KONUT KREDİSİ HESAPLAYICI →</em>
          </a>
          <a href="/kira-getirisi-hesaplama">
            <b>Almadan önce getiriyi görün</b>
            <span>Bir evin net kira getirisini, amortisman süresini ve kredi taksitini hesaplayın.</span>
            <em>KİRA GETİRİSİ HESAPLAYICI →</em>
          </a>
        </section>

        <p className="ka-note">
          Hesaplama {M.yil} yılı oranlarıyla yapılan yaklaşık bir tahmindir; vergi veya hukuki danışmanlık değildir.
          Kesin harç ve döner sermaye tutarı için tapu müdürlüğüne, değer artış kazancı vergisi için bir mali müşavire danışmanız önerilir.
        </p>
      </main>
    </>
  );
}
