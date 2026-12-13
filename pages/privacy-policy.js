import Head from 'next/head';

const UPDATED = '13 Aralık 2026';

const Section = ({ title, children }) => (
  <section className="kv-sec">
    <h2>{title}</h2>
    {children}
  </section>
);

export default function PrivacyPolicy() {
  return (
    <>
      <Head>
        <title>Gizlilik ve KVKK Aydınlatma Metni | M. Onur Kılıç</title>
        <meta name="description" content="monurkilic.com üzerinden paylaşılan kişisel verilerin hangi amaçla işlendiği, kimlerle paylaşıldığı ve KVKK kapsamındaki haklarınız." />
        <meta name="robots" content="noindex" />
      </Head>

      <style dangerouslySetInnerHTML={{ __html: `
        .kv { max-width: 820px; margin: 100px auto; padding: 0 20px; color: #ddd; line-height: 1.8; font-size: 0.98rem; }
        .kv h1 { color: #fff; font-size: 2rem; font-weight: 800; margin: 0 0 8px 0; }
        .kv .kv-date { color: #a8a8a8; font-size: 0.85rem; margin: 0 0 40px 0; }
        .kv-sec { margin-bottom: 34px; }
        .kv-sec h2 { color: #e5484d; font-size: 1.05rem; font-weight: 800; letter-spacing: 0.5px; margin: 0 0 12px 0; }
        .kv-sec p { margin: 0 0 12px 0; }
        .kv-sec ul { margin: 0 0 12px 0; padding-left: 20px; }
        .kv-sec li { margin-bottom: 6px; }
        .kv a { color: #e5484d; font-weight: 600; }
        .kv strong { color: #fff; }
        @media (max-width: 768px) { .kv { margin: 50px auto; } .kv h1 { font-size: 1.6rem; } }
      `}} />

      <main className="kv">
        <h1>Gizlilik ve KVKK Aydınlatma Metni</h1>
        <p className="kv-date">Son güncelleme: {UPDATED}</p>

        <Section title="1. Veri Sorumlusu">
          <p>
            Bu metin, 6698 sayılı Kişisel Verilerin Korunması Kanunu (“KVKK”) uyarınca, <strong>www.monurkilic.com</strong> internet sitesi
            ve bu site üzerinden kurulan iletişim kanalları aracılığıyla paylaşılan kişisel verilerin nasıl işlendiğini açıklar.
          </p>
          <p>
            <strong>Veri sorumlusu:</strong> M. Onur Kılıç (Keller Williams Borsa ekibi)<br />
            <strong>Adres:</strong> Beytepe, Kanuni Sultan Süleyman Blv 18/AA D:1, 06800 Çankaya/Ankara<br />
            <strong>E-posta:</strong> <a href="mailto:hello@monurkilic.com">hello@monurkilic.com</a> · <strong>Telefon:</strong> 0541 640 69 09
          </p>
          <p>Her Keller Williams ofisi bağımsız mülkiyet ve işletmedir.</p>
        </Section>

        <Section title="2. Hangi Verileri İşliyoruz?">
          <ul>
            <li><strong>İletişim verileri:</strong> WhatsApp, telefon veya e-posta ile bize ulaştığınızda paylaştığınız ad-soyad, telefon numarası, e-posta adresi ve mesaj içeriği.</li>
            <li><strong>Mülk bilgileri:</strong> Değerleme formunda paylaştığınız mülk tipi, konum, metrekare, oda sayısı, bina yaşı, kat, ısınma tipi ve eklediğiniz notlar.</li>
            <li><strong>Teknik veriler:</strong> Siteyi ziyaret ettiğinizde barındırma altyapısının güvenlik ve işletim amacıyla tuttuğu IP adresi, tarayıcı bilgisi ve erişim zamanı gibi sunucu kayıtları.</li>
          </ul>
          <p>
            Değerleme formuna girdiğiniz bilgiler sitemizde saklanmaz; “Gönder” butonuna bastığınızda kendi cihazınızda WhatsApp’ta hazır bir mesaj olarak açılır
            ve yalnızca siz gönderdiğinizde bize ulaşır.
          </p>
        </Section>

        <Section title="3. İşleme Amaçları ve Hukuki Sebepler">
          <ul>
            <li>Bilgi, fiyat ve sunum taleplerinize yanıt vermek, değerleme talebinizi değerlendirmek ve sizinle iletişime geçmek (KVKK md. 5/2-c: bir sözleşmenin kurulmasıyla doğrudan ilgili olması).</li>
            <li>Gayrimenkul danışmanlığı hizmetinin yürütülmesi ve mevzuattan doğan yükümlülüklerin yerine getirilmesi (KVKK md. 5/2-ç: hukuki yükümlülük).</li>
            <li>Sitenin güvenli ve kesintisiz çalışması (KVKK md. 5/2-f: meşru menfaat).</li>
          </ul>
          <p>Verileriniz pazarlama listelerine eklenmez ve üçüncü kişilere satılmaz.</p>
        </Section>

        <Section title="4. Verilerin Aktarılması">
          <ul>
            <li><strong>Keller Williams Borsa:</strong> Keller Williams Borsa projelerine ilişkin talepleriniz ve alım-satım süreçleri kapsamında, ofis ve ilgili yetkili danışmanla gerekli ölçüde paylaşılabilir.</li>
            <li><strong>Yetkili kamu kurumları:</strong> Tapu işlemleri gibi yasal süreçlerde ve mevzuatın gerektirdiği hallerde.</li>
            <li><strong>Hizmet sağlayıcılar:</strong> Site Vercel Inc. altyapısında barındırılır; yazı tipleri Google tarafından sunulur; WhatsApp iletişimi Meta Platforms altyapısı üzerinden gerçekleşir. Bu sağlayıcıların sunucuları yurt dışında bulunabilir. Bu aktarımlar KVKK’nın 9. maddesinde öngörülen şartlar çerçevesinde gerçekleştirilir. WhatsApp kanalını kullanmak sizin tercihinizdedir; dilerseniz telefon veya e-posta ile de ulaşabilirsiniz.</li>
          </ul>
        </Section>

        <Section title="5. Saklama Süresi">
          <p>
            Kişisel verileriniz, talebiniz sonuçlanana ve ilgili hizmet ilişkisi devam ettiği sürece saklanır; mevzuatta öngörülen saklama süreleri
            saklıdır. Bu süreler sona erdiğinde verileriniz silinir, yok edilir veya anonim hale getirilir.
          </p>
        </Section>

        <Section title="6. Ziyaret İstatistikleri, Çerezler ve Sosyal Medya İçerikleri">
          <p>
            Sitenin nasıl kullanıldığını anlamak için Vercel Web Analytics kullanılır. Bu araç çerez kullanmaz ve ziyaretçileri tanımlamaz;
            yalnızca hangi sayfaların görüntülendiği, ziyaretçinin geldiği site, ülke, cihaz ve tarayıcı türü gibi toplu istatistikler tutulur.
            WhatsApp butonlarına yapılan tıklamalar da bu kapsamda, kişisel veri içermeyen sayfa görüntülemesi olarak sayılır.
          </p>
          <p>
            Ana sayfadaki Instagram bölümünde, Instagram Graph API aracılığıyla yalnızca kendi Instagram paylaşımlarımız gösterilir; bu süreçte
            ziyaretçilerden kişisel veri toplanmaz.
          </p>
          <p>
            <strong>Meta Pixel (yalnızca onayınızla):</strong> Sitemize ilk girişinizde gösterilen çerez bildiriminde “Kabul et” seçeneğini
            seçerseniz, Meta Platforms Ireland Ltd. tarafından sağlanan Meta Pixel aracı yüklenir. Bu araç; ziyaret ettiğiniz sayfaları, tarayıcı
            ve cihaz bilgilerinizi ve Meta’nın sizi tanımasını sağlayan çerez kimliklerini Meta’ya iletir. Amacımız, Facebook ve Instagram
            reklamlarımızın etkisini ölçmek ve sitemizi ziyaret etmiş kişilere ilgili içerikleri gösterebilmektir. Bu işleme KVKK’nın 5/1 ve
            9. maddeleri uyarınca açık rızanıza dayanır ve veriler yurt dışına aktarılabilir. “Reddet” seçerseniz Meta Pixel hiç yüklenmez.
            Verdiğiniz onayı, tarayıcınızın site verilerini (çerez ve yerel depolama) temizleyerek her zaman geri alabilirsiniz; bildirim
            sonraki ziyaretinizde yeniden gösterilir.
          </p>
        </Section>

        <Section title="7. KVKK Kapsamındaki Haklarınız">
          <p>KVKK’nın 11. maddesi uyarınca;</p>
          <ul>
            <li>Kişisel verilerinizin işlenip işlenmediğini öğrenme ve işlenmişse buna ilişkin bilgi talep etme,</li>
            <li>İşlenme amacını ve amacına uygun kullanılıp kullanılmadığını öğrenme,</li>
            <li>Yurt içinde veya yurt dışında aktarıldığı üçüncü kişileri bilme,</li>
            <li>Eksik veya yanlış işlenmişse düzeltilmesini, şartları oluştuğunda silinmesini veya yok edilmesini isteme ve bu işlemlerin aktarılan üçüncü kişilere bildirilmesini isteme,</li>
            <li>Münhasıran otomatik sistemlerle analiz edilmesi sonucu aleyhinize bir sonucun ortaya çıkmasına itiraz etme,</li>
            <li>Kanuna aykırı işlenmesi sebebiyle zarara uğramanız halinde zararın giderilmesini talep etme</li>
          </ul>
          <p>haklarına sahipsiniz.</p>
        </Section>

        <Section title="8. Başvuru">
          <p>
            Haklarınıza ilişkin taleplerinizi <a href="mailto:hello@monurkilic.com">hello@monurkilic.com</a> adresine e-posta ile veya yukarıdaki
            adrese yazılı olarak iletebilirsiniz. Başvurunuz en geç 30 gün içinde ücretsiz olarak sonuçlandırılır.
          </p>
          <p>
            <strong>Instagram / Meta verileri için silme talebi:</strong> Sitedeki Instagram bölümüne ilişkin her türlü veri silme talebinizi de aynı
            e-posta adresine iletebilirsiniz.
          </p>
        </Section>
      </main>
    </>
  );
}
