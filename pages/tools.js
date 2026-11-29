import { useState, useEffect, useMemo } from 'react';
import Head from 'next/head';
import { waLink } from '../lib/whatsapp';
import { useRouter } from 'next/router';


// Varsayılan değerler (URL ile ezilebilir: /tools?fiyat=...&kira=...)
const DEFAULTS = {
  fiyat: 10000000,
  kira: 45000,
  tapu: 2,        // Tapu harcı alıcı payı (%) - 492 s. Harçlar Kanunu, binde 20
  komisyon: 2,    // Hizmet bedeli (%), KDV ayrıca eklenir
  tadilat: 0,     // Tadilat / eşya (₺)
  gider: 20000,   // Yıllık giderler: emlak vergisi, DASK, konut sigortası, bakım (₺)
  bos: 1,         // Yılda boş kalma (ay)
};
const KDV = 0.20;

const fmt = (n, digits = 0) =>
  Number.isFinite(n) ? n.toLocaleString('tr-TR', { minimumFractionDigits: digits, maximumFractionDigits: digits }) : '-';

const parseNum = (str) => {
  if (typeof str === 'number') return str;
  const cleaned = String(str).replace(/\./g, '').replace(',', '.').replace(/[^\d.]/g, '');
  const n = parseFloat(cleaned);
  return Number.isFinite(n) ? n : 0;
};

// Binlik ayraçlı (10.000.000) para girişi
function MoneyInput({ value, onChange, ...rest }) {
  return (
    <input
      type="text"
      inputMode="numeric"
      value={value ? fmt(value) : ''}
      onChange={(e) => onChange(parseNum(e.target.value))}
      {...rest}
    />
  );
}

function NumberInput({ value, onChange, step = '1', ...rest }) {
  return (
    <input
      type="number"
      inputMode="decimal"
      step={step}
      min="0"
      value={value}
      onChange={(e) => onChange(e.target.value === '' ? 0 : parseFloat(e.target.value))}
      {...rest}
    />
  );
}

export default function Tools() {
  const router = useRouter();

  // Kira getirisi girdileri
  const [fiyat, setFiyat] = useState(DEFAULTS.fiyat);
  const [kira, setKira] = useState(DEFAULTS.kira);
  const [tapu, setTapu] = useState(DEFAULTS.tapu);
  const [komisyon, setKomisyon] = useState(DEFAULTS.komisyon);
  const [tadilat, setTadilat] = useState(DEFAULTS.tadilat);
  const [gider, setGider] = useState(DEFAULTS.gider);
  const [bos, setBos] = useState(DEFAULTS.bos);
  const [copied, setCopied] = useState(false);

  // Kredi girdileri
  const [loanAmount, setLoanAmount] = useState(2000000);
  const [annualInterest, setAnnualInterest] = useState(42);
  const [term, setTerm] = useState(120);

  // Paylaşılan bağlantıdaki değerleri yükle
  useEffect(() => {
    if (!router.isReady) return;
    const q = router.query;
    const setters = { fiyat: setFiyat, kira: setKira, tapu: setTapu, komisyon: setKomisyon, tadilat: setTadilat, gider: setGider, bos: setBos };
    Object.entries(setters).forEach(([key, setter]) => {
      if (q[key] !== undefined && q[key] !== '') setter(parseNum(q[key]));
    });
  }, [router.isReady]); // eslint-disable-line react-hooks/exhaustive-deps

  // Kira getirisi hesabı
  const sonuc = useMemo(() => {
    const kiraliAy = Math.max(0, 12 - Math.min(bos, 12));
    const yillikBrutKira = kira * 12;
    const yillikNetGelir = kira * kiraliAy - gider;
    const tapuTutar = fiyat * (tapu / 100);
    const komisyonTutar = fiyat * (komisyon / 100) * (1 + KDV);
    const alimMasrafi = tapuTutar + komisyonTutar + tadilat;
    const toplamYatirim = fiyat + alimMasrafi;

    return {
      brutGetiri: fiyat > 0 ? (yillikBrutKira / fiyat) * 100 : NaN,
      netGetiri: toplamYatirim > 0 ? (yillikNetGelir / toplamYatirim) * 100 : NaN,
      brutAmortisman: yillikBrutKira > 0 ? fiyat / yillikBrutKira : NaN,
      netAmortisman: yillikNetGelir > 0 ? toplamYatirim / yillikNetGelir : NaN,
      yillikNetGelir,
      tapuTutar,
      komisyonTutar,
      alimMasrafi,
      toplamYatirim,
    };
  }, [fiyat, kira, tapu, komisyon, tadilat, gider, bos]);

  // Kredi hesabı
  const monthlyPayment = useMemo(() => {
    const r = annualInterest / 100 / 12;
    const n = term;
    const P = loanAmount;
    if (!(n > 0) || !(P > 0)) return 0;
    if (r > 0) return Math.round((P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1));
    return Math.round(P / n);
  }, [loanAmount, annualInterest, term]);

  const shareQuery = new URLSearchParams({ fiyat, kira, tapu, komisyon, tadilat, gider, bos }).toString();
  const shareUrl = `https://www.monurkilic.com/tools?${shareQuery}`;

  const whatsappMessage =
    `Merhaba Onur Bey, sitenizdeki kira getirisi hesaplayıcısında şu hesabı yaptım:\n` +
    `Satış bedeli: ${fmt(fiyat)} TL\n` +
    `Aylık kira: ${fmt(kira)} TL\n` +
    `Brüt getiri: %${fmt(sonuc.brutGetiri, 2)} · Net getiri: %${fmt(sonuc.netGetiri, 2)}\n` +
    `Bu yatırımı birlikte değerlendirmek istiyorum.\n${shareUrl}`;
  const whatsappUrl = waLink('hesaplayici', whatsappMessage);

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (e) {
      window.prompt('Bağlantıyı kopyalayın:', shareUrl);
    }
  };

  return (
    <>
      <Head>
        <title>Kira Getirisi Hesaplama | M. Onur Kılıç</title>
        <meta name="description" content="Bir evin brüt ve net kira getirisini, tapu harcı, hizmet bedeli, boş kalma süresi ve yıllık giderlerle birlikte hesaplayın. Kredi taksit hesaplayıcısı." />
        <meta property="og:title" content="Kira Getirisi Hesaplama | M. Onur Kılıç" />
        <meta property="og:description" content="Brüt ve net kira getirisi, amortisman süresi ve kredi taksiti hesaplayıcısı." />
      </Head>

      <style dangerouslySetInnerHTML={{ __html: `
        .tools-page { max-width: 1100px; margin: 120px auto; padding: 0 20px; font-family: 'Inter', sans-serif; color: #fff; -webkit-font-smoothing: antialiased; }
        .page-title { color: #e5484d; font-size: 3rem; font-weight: 800; letter-spacing: 6px; text-transform: uppercase; text-align: center; margin-bottom: 20px; }
        .page-lead { text-align: center; color: #ccc; max-width: 700px; margin: 0 auto 60px auto; line-height: 1.7; font-weight: 500; }

        .tool-card { background: #1a1a1a; border: 2px solid rgba(189, 30, 36, 0.15); padding: 45px; box-shadow: 0 20px 50px rgba(0,0,0,0.5); margin-bottom: 40px; }
        .tool-header { color: #e5484d; font-size: 1.3rem; font-weight: 800; letter-spacing: 2px; margin: 0 0 35px 0; border-bottom: 1px solid rgba(189, 30, 36, 0.2); padding-bottom: 15px; text-transform: uppercase; }
        .sub-header { color: #fff; opacity: 0.75; font-size: 0.72rem; font-weight: 800; letter-spacing: 2px; text-transform: uppercase; margin: 10px 0 18px 0; }

        .rent-layout { display: grid; grid-template-columns: 1.1fr 1fr; gap: 40px; align-items: start; }
        .input-row { display: grid; grid-template-columns: 1fr 1fr; gap: 0 20px; }

        .input-group { margin-bottom: 22px; }
        .input-group label { display: block; font-size: 0.72rem; font-weight: 800; color: #ffffff; letter-spacing: 1.5px; margin-bottom: 9px; text-transform: uppercase; }
        .input-group small { display: block; color: #a8a8a8; font-size: 0.72rem; margin-top: 6px; line-height: 1.4; }
        .input-group input { width: 100%; padding: 14px; background: #111111; border: 1px solid rgba(189, 30, 36, 0.2); color: #fff; font-size: 1.05rem; font-weight: 600; outline: none; transition: 0.3s; border-radius: 2px; }
        .input-group input:focus { border-color: #bd1e24; background: #1a1a1a; }

        .result-panel { background: #bd1e24; color: #ffffff; padding: 30px; border-radius: 2px; }
        .result-item { display: flex; justify-content: space-between; align-items: center; gap: 15px; margin-bottom: 15px; border-bottom: 1px solid rgba(255,255,255,0.2); padding-bottom: 12px; }
        .result-item:last-child { border: none; margin: 0; padding: 0; }
        .result-label { font-size: 0.8rem; font-weight: 800; text-transform: uppercase; letter-spacing: 1px; }
        .result-value { font-size: 1.5rem; font-weight: 900; text-align: right; white-space: nowrap; }
        .result-item.hero .result-value { font-size: 2.2rem; }

        .breakdown { margin-top: 20px; background: #111111; border: 1px solid rgba(189,30,36,0.15); padding: 20px 22px; font-size: 0.85rem; color: #ccc; }
        .breakdown div { display: flex; justify-content: space-between; padding: 6px 0; }
        .breakdown div.total { border-top: 1px solid rgba(255,255,255,0.1); margin-top: 6px; padding-top: 10px; color: #fff; font-weight: 800; }

        .action-row { display: flex; gap: 12px; margin-top: 20px; flex-wrap: wrap; }
        .btn-wa { flex: 1; min-width: 200px; text-align: center; background: #25D366; color: #fff; padding: 16px; text-decoration: none; font-weight: 800; letter-spacing: 1px; font-size: 0.85rem; border-radius: 4px; transition: 0.3s; }
        .btn-wa:hover { background: #1ebe5b; }
        .btn-ghost { flex: 1; min-width: 160px; background: transparent; border: 1px solid #bd1e24; color: #e5484d; padding: 16px; font-weight: 800; letter-spacing: 1px; font-size: 0.85rem; border-radius: 4px; cursor: pointer; transition: 0.3s; }
        .btn-ghost:hover { background: #bd1e24; color: #fff; }

        .loan-layout { display: grid; grid-template-columns: 1fr 1fr; gap: 40px; align-items: center; }

        .kira-banner { display: flex; justify-content: space-between; align-items: center; gap: 16px; flex-wrap: wrap; text-decoration: none; color: #fff; background: #1a1a1a; border: 1px solid rgba(189,30,36,0.35); border-left: 5px solid #bd1e24; padding: 18px 22px; margin: -30px 0 40px 0; transition: .3s; }
        .kira-banner:hover { border-color: #bd1e24; }
        .kira-banner em { font-style: normal; color: #e5484d; font-weight: 800; letter-spacing: 1px; font-size: 0.85rem; }

        .disclaimer { font-size: 0.75rem; color: #a8a8a8; margin-top: 20px; text-align: center; line-height: 1.8; max-width: 800px; margin-left: auto; margin-right: auto; }

        @media (max-width: 900px) {
          .rent-layout, .loan-layout { grid-template-columns: 1fr; gap: 25px; }
        }
        @media (max-width: 768px) {
          .tools-page { margin: 60px auto; }
          .page-title { font-size: 1.9rem; letter-spacing: 3px; }
          .tool-card { padding: 28px 18px; }
          .input-row { grid-template-columns: 1fr; }
          .result-value { font-size: 1.25rem; }
          .result-item.hero .result-value { font-size: 1.8rem; }
        }
      `}} />

      <main className="tools-page">
        <h1 className="page-title">HESAPLAYICILAR</h1>
        <p className="page-lead">
          Bir evin kira getirisini yalnızca "kira × 12 ÷ fiyat" ile değil; tapu harcı, hizmet bedeli, boş kalma süresi ve yıllık giderlerle birlikte görün.
        </p>

        <a href="/kira-artis-hesaplama" className="kira-banner">
          <span><b>Kira artış hesaplayıcı</b> · Bu ay kiranıza yasal olarak en fazla ne kadar zam yapılabilir?</span>
          <em>HESAPLA →</em>
        </a>
        <a href="/satis-masrafi-hesaplama" className="kira-banner" style={{ marginTop: '-24px' }}>
          <span><b>Satış masrafı hesaplayıcı</b> · Tapu harcı, hizmet bedeli ve vergi: alıcı ve satıcı ne öder?</span>
          <em>HESAPLA →</em>
        </a>

        {/* KİRA GETİRİSİ */}
        <section className="tool-card">
          <h2 className="tool-header">Kira Getirisi Hesaplayıcı</h2>
          <div className="rent-layout">
            <div>
              <p className="sub-header">Mülk</p>
              <div className="input-row">
                <div className="input-group">
                  <label htmlFor="fiyat">Satış Bedeli (₺)</label>
                  <MoneyInput id="fiyat" value={fiyat} onChange={setFiyat} />
                </div>
                <div className="input-group">
                  <label htmlFor="kira">Aylık Kira (₺)</label>
                  <MoneyInput id="kira" value={kira} onChange={setKira} />
                </div>
              </div>

              <p className="sub-header">Alım Masrafları</p>
              <div className="input-row">
                <div className="input-group">
                  <label htmlFor="tapu">Tapu Harcı – Alıcı Payı (%)</label>
                  <NumberInput id="tapu" step="0.1" value={tapu} onChange={setTapu} />
                  <small>Yasal oran alıcı için %2'dir.</small>
                </div>
                <div className="input-group">
                  <label htmlFor="komisyon">Hizmet Bedeli (%)</label>
                  <NumberInput id="komisyon" step="0.1" value={komisyon} onChange={setKomisyon} />
                  <small>Üzerine %20 KDV eklenerek hesaplanır.</small>
                </div>
              </div>
              <div className="input-group">
                <label htmlFor="tadilat">Tadilat / Eşya (₺)</label>
                <MoneyInput id="tadilat" value={tadilat} onChange={setTadilat} placeholder="0" />
              </div>

              <p className="sub-header">Yıllık Giderler</p>
              <div className="input-row">
                <div className="input-group">
                  <label htmlFor="gider">Yıllık Giderler (₺)</label>
                  <MoneyInput id="gider" value={gider} onChange={setGider} placeholder="0" />
                  <small>Emlak vergisi, DASK, konut sigortası, bakım-onarım.</small>
                </div>
                <div className="input-group">
                  <label htmlFor="bos">Boş Kalma (Ay / Yıl)</label>
                  <NumberInput id="bos" step="0.5" value={bos} onChange={setBos} />
                  <small>Kiracı değişimi arasında geçen süre.</small>
                </div>
              </div>
            </div>

            <div>
              <div className="result-panel" aria-live="polite">
                <div className="result-item hero">
                  <span className="result-label">Net Kira Getirisi</span>
                  <span className="result-value">%{fmt(sonuc.netGetiri, 2)}</span>
                </div>
                <div className="result-item">
                  <span className="result-label">Brüt Kira Getirisi</span>
                  <span className="result-value">%{fmt(sonuc.brutGetiri, 2)}</span>
                </div>
                <div className="result-item">
                  <span className="result-label">Net Geri Dönüş</span>
                  <span className="result-value">{fmt(sonuc.netAmortisman, 1)} Yıl</span>
                </div>
                <div className="result-item">
                  <span className="result-label">Brüt Geri Dönüş</span>
                  <span className="result-value">{fmt(sonuc.brutAmortisman, 1)} Yıl</span>
                </div>
              </div>

              <div className="breakdown">
                <div><span>Tapu harcı (alıcı)</span><span>₺{fmt(sonuc.tapuTutar)}</span></div>
                <div><span>Hizmet bedeli + KDV</span><span>₺{fmt(sonuc.komisyonTutar)}</span></div>
                {tadilat > 0 && <div><span>Tadilat / eşya</span><span>₺{fmt(tadilat)}</span></div>}
                <div className="total"><span>Toplam yatırım</span><span>₺{fmt(sonuc.toplamYatirim)}</span></div>
                <div className="total"><span>Yıllık net kira geliri</span><span>₺{fmt(sonuc.yillikNetGelir)}</span></div>
              </div>

              <div className="action-row">
                <a href={whatsappUrl} target="_blank" rel="noreferrer" className="btn-wa">BU HESABI DANIŞMANLA DEĞERLENDİR</a>
                <button type="button" className="btn-ghost" onClick={copyLink}>{copied ? 'KOPYALANDI ✓' : 'BAĞLANTIYI KOPYALA'}</button>
              </div>
            </div>
          </div>
        </section>

        {/* KREDİ */}
        <section className="tool-card">
          <h2 className="tool-header">Kredi Taksit Hesaplayıcı</h2>
          <div className="loan-layout">
            <div>
              <div className="input-group">
                <label htmlFor="kredi">Kredi Tutarı (₺)</label>
                <MoneyInput id="kredi" value={loanAmount} onChange={setLoanAmount} />
              </div>
              <div className="input-row">
                <div className="input-group">
                  <label htmlFor="faiz">Yıllık Faiz Oranı (%)</label>
                  <NumberInput id="faiz" step="0.1" value={annualInterest} onChange={setAnnualInterest} />
                </div>
                <div className="input-group">
                  <label htmlFor="vade">Vade (Ay)</label>
                  <NumberInput id="vade" value={term} onChange={setTerm} />
                </div>
              </div>
            </div>
            <div className="result-panel" aria-live="polite">
              <div className="result-item">
                <span className="result-label">Aylık Taksit</span>
                <span className="result-value">₺{fmt(monthlyPayment)}</span>
              </div>
              <div className="result-item">
                <span className="result-label">Toplam Geri Ödeme</span>
                <span className="result-value">₺{fmt(monthlyPayment * term)}</span>
              </div>
              <div className="result-item">
                <span className="result-label">Toplam Faiz</span>
                <span className="result-value">₺{fmt(Math.max(0, monthlyPayment * term - loanAmount))}</span>
              </div>
            </div>
          </div>
        </section>

        <p className="disclaimer">
          * Bu hesaplayıcı genel bilgilendirme amaçlıdır ve yatırım tavsiyesi değildir. Kira gelir vergisi, aidat, kira artışları, değer artışı ve enflasyon hesaba katılmamıştır. Kredi hesabına BSMV/KKDF ve dosya masrafları dahil değildir.<br />
          Gerçek bir yatırım kararı için mülke özel değerleme yaptırmanız önerilir.
        </p>
      </main>
    </>
  );
}
