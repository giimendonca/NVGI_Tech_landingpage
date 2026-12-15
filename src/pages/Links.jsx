import { ArrowUpRight, Mail, MessageCircle, Globe } from "lucide-react";
import { EMAIL, VAIDEZAP_URL, whatsappUrl } from "../config/contact.js";
import { instagramUrl } from "../config/contact.js";

const utm = (url) => `${url}${url.includes("?") ? "&" : "?"}utm_source=instagram&utm_medium=bio`;
export default function Links() {
  return <main className="simple-page bio-page"><a className="bio-brand" href="/"><img src="/assets/logo/nvgi-simbolo.svg" alt="NVGI Tech"/> <span>NVGI<span>TECH</span></span></a><p className="bio-tagline">Tecnologia que tira sua ideia do papel.</p><div className="bio-actions">
    <a className="bio-button bio-primary" href={utm(whatsappUrl("Olá! Vim pelo Instagram e quero conversar sobre uma solução."))} target="_blank" rel="noreferrer"><MessageCircle/>Chamar no WhatsApp<ArrowUpRight/></a>
    <a className="bio-button" href={utm(VAIDEZAP_URL)} target="_blank" rel="noreferrer">Conhecer o Vai de ZAP<ArrowUpRight/></a>
    <a className="bio-button" href={utm("https://nvgitech.com.br/")}>Ver o site da NVGI<Globe/><ArrowUpRight/></a>
    <a className="bio-button" href={`mailto:${EMAIL}?subject=${encodeURIComponent("Contato pelo Instagram | utm_source=instagram&utm_medium=bio")}`}>Mandar e-mail<Mail/><ArrowUpRight/></a>
  </div><a className="bio-instagram" href={utm(instagramUrl())} target="_blank" rel="noreferrer">Instagram da NVGI Tech</a></main>;
}
