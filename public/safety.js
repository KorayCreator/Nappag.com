export const MAX_IMAGE = 180000;
export function username(value) {
  const n = value.trim().toLowerCase();
  if (!/^[a-z0-9_]{3,24}$/.test(n)) throw Error('Kullanıcı adı 3–24 küçük harf, rakam veya alt çizgi olmalıdır.');
  return n;
}
export function imageOK(value) {
  return typeof value === 'string' && (value === '' || (value.length <= MAX_IMAGE && /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(value)));
}
export function limitedText(value, max, required = false) {
  const text = value.trim();
  if (text.length > max || (required && !text)) throw Error(`Metin en fazla ${max} karakter olmalıdır.`);
  return text;
}
