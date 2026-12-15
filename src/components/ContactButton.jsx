import { MessageCircle } from "lucide-react";
import { whatsappUrl } from "../config/contact.js";

export default function ContactButton({ message, children = "Chamar no WhatsApp", className = "btn-primary" }) {
  return <a className={className} href={whatsappUrl(message)} target="_blank" rel="noreferrer"><MessageCircle size={17}/>{children}</a>;
}
