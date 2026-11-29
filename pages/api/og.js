import { ImageResponse } from 'next/og';

export const config = { runtime: 'edge' };

// Satori woff2 okuyamaz; Google Fonts'tan yalnızca gereken harflerle TTF çekilir.
async function loadFont(weight, text) {
  try {
    const css = await (await fetch(`https://fonts.googleapis.com/css2?family=Inter:wght@${weight}&text=${encodeURIComponent(text)}`)).text();
    const m = css.match(/src: url\((.+?)\) format\('(opentype|truetype)'\)/);
    if (!m) return null;
    return await (await fetch(m[1])).arrayBuffer();
  } catch {
    return null;
  }
}

const RED = '#bd1e24';

// /api/og?t=kira&ay=Kasım 2026&oran=31,23
// /api/og?t=masraf
export default async function handler(req) {
  const { searchParams } = new URL(req.url);
  const t = searchParams.get('t') || 'kira';

  let eyebrow, big, line, path;
  if (t === 'masraf') {
    eyebrow = 'EV SATIŞ MASRAFI HESAPLAMA';
    big = 'Kim ne öder?';
    line = 'Tapu harcı %2 + %2 · Hizmet bedeli · Döner sermaye · Vergi';
    path = 'monurkilic.com/satis-masrafi-hesaplama';
  } else {
    const ay = searchParams.get('ay') || '';
    const oran = searchParams.get('oran') || '';
    eyebrow = `${ay} KİRA ARTIŞ ÜST SINIRI`.toLocaleUpperCase('tr-TR').trim();
    big = `%${oran}`;
    line = 'Kiranızı yazın, yeni kiranın yasal üst sınırını hemen görün.';
    path = 'monurkilic.com/kira-artis-hesaplama';
  }

  const all = `${eyebrow}${big}${line}${path}M. ONUR KILIÇHESAPLA →`;
  const [bold, regular] = await Promise.all([loadFont(800, all), loadFont(500, all)]);
  const fonts = [];
  if (bold) fonts.push({ name: 'Inter', data: bold, weight: 800, style: 'normal' });
  if (regular) fonts.push({ name: 'Inter', data: regular, weight: 500, style: 'normal' });

  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', background: '#111111', color: '#fff', fontFamily: 'Inter' }}>
        <div style={{ width: 28, height: '100%', background: RED, display: 'flex' }} />
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '64px 72px' }}>
          <div style={{ display: 'flex', fontSize: 30, fontWeight: 800, letterSpacing: 4, color: '#e5484d' }}>{eyebrow}</div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', fontSize: t === 'masraf' ? 120 : 190, fontWeight: 800, lineHeight: 1, letterSpacing: -2 }}>{big}</div>
            <div style={{ display: 'flex', fontSize: 34, fontWeight: 500, color: '#d0d0d0', marginTop: 28 }}>{line}</div>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <div style={{ display: 'flex', fontSize: 28, fontWeight: 800, letterSpacing: 2 }}>M. ONUR KILIÇ</div>
              <div style={{ display: 'flex', fontSize: 22, fontWeight: 500, color: '#a8a8a8', marginTop: 6 }}>{path}</div>
            </div>
            <div style={{ display: 'flex', background: RED, padding: '18px 30px', fontSize: 26, fontWeight: 800, letterSpacing: 2 }}>HESAPLA →</div>
          </div>
        </div>
      </div>
    ),
    { width: 1200, height: 630, fonts: fonts.length ? fonts : undefined }
  );
}
