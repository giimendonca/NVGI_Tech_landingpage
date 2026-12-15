import { ArrowLeft } from "lucide-react";
export default function NotFound() { return <main className="simple-page not-found"><span className="kicker">ERRO 404</span><h1>Esta página não existe.</h1><p>O endereço pode estar incorreto ou a página foi movida.</p><a className="btn-primary" href="/"><ArrowLeft/>Voltar ao início</a></main>; }
