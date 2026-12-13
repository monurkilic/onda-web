import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import Link from 'next/link';

// Meta Pixel: yalnızca ziyaretçi "Kabul et" derse yüklenir (KVKK açık rıza).
// Karar tarayıcıda saklanır; "Reddet" denirse hiçbir Meta kodu yüklenmez.
const PIXEL_ID = '1161337793349251';
const KEY = 'mk-cerez-onay'; // 'evet' | 'hayir'

function readChoice() {
  try { return window.localStorage.getItem(KEY); } catch { return null; }
}
function saveChoice(v) {
  try { window.localStorage.setItem(KEY, v); } catch {}
}

// Onay verilmişse Meta'ya olay gönderir; aksi halde hiçbir şey yapmaz
export function trackMeta(event, params) {
  try {
    if (typeof window === 'undefined' || !window.fbq) return;
    if (window.localStorage.getItem(KEY) !== 'evet') return;
    if (window.localStorage.getItem('mk-analitik-kapali') === '1') return;
    window.fbq('track', event, params || {});
  } catch {}
}

function projectView(path) {
  const m = path.split('?')[0].match(/^\/(projects|portfolio)\/([^/]+)/);
  if (m) trackMeta('ViewContent', { content_type: 'proje', content_name: m[2] });
}

function loadPixel() {
  if (window.fbq) return;
  /* eslint-disable */
  !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
  n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
  n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
  t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
  document,'script','https://connect.facebook.net/en_US/fbevents.js');
  /* eslint-enable */
  window.fbq('init', PIXEL_ID);
  window.fbq('track', 'PageView');
  projectView(window.location.pathname);
}

export default function MetaPixel({ disabled }) {
  const router = useRouter();
  const [choice, setChoice] = useState('pending'); // 'pending' until read on the client

  useEffect(() => {
    if (disabled) return;
    // Kendi ziyaretlerini sayım dışı bırakan tarayıcıda (?analitik=kapat) Pixel de yüklenmez
    let own = false;
    try {
      own = window.localStorage.getItem('mk-analitik-kapali') === '1' ||
        new URLSearchParams(window.location.search).get('analitik') === 'kapat';
    } catch {}
    if (own) { setChoice('kendi'); return; }
    const c = readChoice();
    setChoice(c || null);
    if (c === 'evet') loadPixel();
  }, [disabled]);

  // Sayfa geçişlerinde (tam yenileme olmadan) PageView gönder
  useEffect(() => {
    if (disabled) return;
    const onRoute = (url) => { trackMeta('PageView'); projectView(url); };
    // WhatsApp ve telefon tıklamaları = iletişim (paylaş linkleri hariç)
    const onClick = (e) => {
      const a = e.target.closest && e.target.closest('a[href]');
      if (!a) return;
      const h = a.getAttribute('href') || '';
      if (h.startsWith('/wa/') || /wa\.me\/\d|api\.whatsapp\.com\/send\?phone/.test(h)) trackMeta('Contact', { content_name: 'whatsapp', content_category: window.location.pathname });
      else if (h.startsWith('tel:')) trackMeta('Contact', { content_name: 'telefon', content_category: window.location.pathname });
    };
    router.events.on('routeChangeComplete', onRoute);
    document.addEventListener('click', onClick, true);
    return () => { router.events.off('routeChangeComplete', onRoute); document.removeEventListener('click', onClick, true); };
  }, [router.events, disabled]);

  if (disabled || choice !== null) return null;

  const decide = (v) => { saveChoice(v); setChoice(v); if (v === 'evet') loadPixel(); };

  return (
    <div className="ck-bar" role="dialog" aria-label="Çerez tercihi">
      <p>
        Reklamlarımızın etkisini ölçmek ve size uygun içerikler gösterebilmek için onayınızla Meta Pixel çerezi kullanıyoruz.
        Ayrıntılar <Link href="/privacy-policy">Gizlilik Politikası</Link>’nda.
      </p>
      <div className="ck-btns">
        <button className="ck-no" onClick={() => decide('hayir')}>Reddet</button>
        <button className="ck-yes" onClick={() => decide('evet')}>Kabul et</button>
      </div>
      <style jsx>{`
        .ck-bar { position: fixed; left: 16px; right: 16px; bottom: 16px; max-width: 760px; margin: 0 auto; z-index: 8600;
          background: #1b1b1b; color: #e8e8e8; border: 1px solid rgba(189,30,36,0.45); border-radius: 10px; padding: 14px 16px;
          display: flex; gap: 14px; align-items: center; box-shadow: 0 10px 30px rgba(0,0,0,0.5); font-size: 0.86rem; line-height: 1.45; }
        .ck-bar p { margin: 0; flex: 1; }
        .ck-bar :global(a) { color: #ff6b70; text-decoration: underline; }
        .ck-btns { display: flex; gap: 8px; flex-shrink: 0; }
        button { border-radius: 6px; padding: 9px 16px; font-weight: 700; font-size: 0.85rem; cursor: pointer; font-family: inherit; }
        .ck-no { background: transparent; color: #ddd; border: 1px solid rgba(255,255,255,0.3); }
        .ck-yes { background: #bd1e24; color: #fff; border: 1px solid #bd1e24; }
        @media (max-width: 768px) {
          .ck-bar { flex-direction: column; align-items: stretch; bottom: calc(76px + env(safe-area-inset-bottom)); left: 10px; right: 10px; }
          .ck-btns button { flex: 1; }
        }
      `}</style>
    </div>
  );
}
