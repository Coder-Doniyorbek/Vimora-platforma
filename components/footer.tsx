import Link from "next/link";
import { Logo } from "./logo";
import type { Dict } from "@/lib/i18n";

export function Footer({ t }: { t: Dict["footer"] }) {
  return <footer className="footer"><div className="container"><div className="footer-grid"><div><Logo/><p style={{maxWidth:330,marginTop:18}}>{t.tagline}</p></div><div><h4>{t.platform}</h4><div className="footer-links"><Link href="/templates">{t.designs}</Link><Link href="/pricing">{t.pricing}</Link><Link href="/#how">{t.how}</Link><Link href="/track-order">{t.track}</Link></div></div><div><h4>{t.help}</h4><div className="footer-links"><Link href="/faq">{t.faq}</Link><Link href="/contact">{t.contact}</Link><Link href="/privacy">{t.privacy}</Link></div></div><div><h4>{t.contactTitle}</h4><div className="footer-links"><a href="tel:+998901234567">+998 90 123 45 67</a><a href="https://t.me/vimora_uz">@vimora_uz</a><a href="mailto:hello@vimora.uz">hello@vimora.uz</a></div></div></div><div className="footer-bottom"><span>{t.rights}</span><span>{t.city}</span></div></div></footer>
}
