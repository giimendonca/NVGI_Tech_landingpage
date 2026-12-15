export const WHATSAPP = "55DDDNUMERO"; // Substituir pelo número com DDI e DDD, somente dígitos.
export const INSTAGRAM = "usuario"; // Substituir pelo @ do perfil, sem arroba.
export const EMAIL = "contato@nvgitech.com.br";
export const VAIDEZAP_URL = "https://LINK_VAIDEZAP"; // Substituir pelo endereço público do produto.

export function whatsappUrl(message) {
  return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`;
}
export function instagramUrl() {
  return `https://ig.me/m/${INSTAGRAM}`;
}
