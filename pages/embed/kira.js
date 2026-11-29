import { useState } from 'react';
import Head from 'next/head';
import { KIRA_ORANI } from '../../data/kira';

// Başka sitelere iframe ile eklenen sade kira artış hesaplayıcısı. Site menüsü/footer'ı yok (_app.js).
const fmt = (n) => (Number.isFinite(n) ? Math.round(n).toLocaleString('tr-TR') : '-');
const fmtRate = (n) => n.toLocaleString('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const parseNum = (str) => {
  const n = parseFloat(String(str).replace(/\./g, '').replace(',', '.').replace(/[^\d.]/g, ''));
  return Number.isFinite(n) ? n : 0;
};

export default function KiraEmbed() {
  const [kira, setKira] = useState(20000);
  const yeni = kira * (1 + KIRA_ORANI.oran / 100);

  return (
    <>
      <Head>
        <title>Kira Artış Hesaplama | M. Onur Kılıç</title>
        <meta name="robots" content="noindex" />
        <link rel="canonical" href="https://www.monurkilic.com/kira-artis-hesaplama" />
      </Head>
      <style dangerouslySetInnerHTML={{ __html: `
        html, body { margin: 0; background: transparent; }
        .e { font-family: var(--font-inter), system-ui, -apple-system, 'Segoe UI', sans-serif; box-sizing: border-box; max-width: 520px; margin: 0 auto; background: #fff; color: #1a1a1a; border: 1px solid #e3e0dc; border-top: 5px solid #bd1e24; padding: 22px; }
        .e * { box-sizing: border-box; }
        .e h1 { font-size: 1.05rem; margin: 0 0 4px 0; font-weight: 800; }
        .e p { margin: 0 0 16px 0; font-size: 0.85rem; color: #555; line-height: 1.5; }
        .e label { display: block; font-size: 0.72rem; font-weight: 800; letter-spacing: 1px; text-transform: uppercase; margin-bottom: 6px; }
        .e input { width: 100%; padding: 12px; font-size: 1.1rem; font-weight: 700; border: 1px solid #d6d2cc; border-radius: 3px; outline: none; }
        .e input:focus { border-color: #bd1e24; }
        .e .r { margin-top: 16px; background: #bd1e24; color: #fff; padding: 16px; display: flex; justify-content: space-between; align-items: center; gap: 10px; }
        .e .r span { font-size: 0.75rem; font-weight: 800; letter-spacing: 1px; text-transform: uppercase; }
        .e .r b { font-size: 1.6rem; font-weight: 900; white-space: nowrap; }
        .e .d { display: flex; justify-content: space-between; font-size: 0.85rem; color: #444; padding: 10px 2px 0; }
        .e .f { margin-top: 14px; font-size: 0.75rem; color: #777; display: flex; justify-content: space-between; gap: 10px; flex-wrap: wrap; }
        .e .f a { color: #bd1e24; font-weight: 800; text-decoration: none; }
      `}} />
      <div className="e">
        <h1>{KIRA_ORANI.ay} kira artış hesaplama</h1>
        <p>Yasal üst sınır <b>%{fmtRate(KIRA_ORANI.oran)}</b> (TÜFE 12 aylık ortalama, {KIRA_ORANI.veriAyi}).</p>
        <label htmlFor="k">Mevcut aylık kira (₺)</label>
        <input id="k" type="text" inputMode="numeric" value={kira ? kira.toLocaleString('tr-TR') : ''} onChange={(e) => setKira(parseNum(e.target.value))} />
        <div className="r"><span>Yeni kira (en fazla)</span><b>{fmt(yeni)} ₺</b></div>
        <div className="d"><span>Aylık artış</span><b>+{fmt(yeni - kira)} ₺</b></div>
        <div className="f">
          <span>Bir sonraki oran: {KIRA_ORANI.sonraki}</span>
          <a href="https://www.monurkilic.com/kira-artis-hesaplama" target="_blank" rel="noopener">monurkilic.com →</a>
        </div>
      </div>
    </>
  );
}
