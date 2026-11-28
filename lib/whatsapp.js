// Tüm WhatsApp bağlantıları önce /wa/<kaynak> sayfasından geçer.
// Böylece Vercel Web Analytics'te hangi sayfadan kaç WhatsApp tıklaması geldiği
// sayfa ziyareti olarak görünür (ücretsiz planda özel olay sayımı olmadığı için).
export const WHATSAPP_NUMBER = '905416406909';

export const waDirect = (text) =>
  `https://wa.me/${WHATSAPP_NUMBER}${text ? `?text=${encodeURIComponent(text)}` : ''}`;

export const waLink = (kaynak, text) =>
  `/wa/${kaynak}${text ? `?text=${encodeURIComponent(text)}` : ''}`;
