import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft, Check } from "lucide-react";
import { formatPrice } from "@/lib/data";
import { getTemplateBySlug } from "@/lib/store";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const t = getTemplateBySlug(slug);
  return t ? { title: t.name, description: t.description, openGraph: { images: [t.image] } } : { title: "VIMORA" };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const x = getTemplateBySlug(slug);
  if (!x || x.status === "INACTIVE") notFound();

  return (
    <section className="section">
      <div className="container preview-grid">
        <div className="preview-main">
          <Image src={x.image} alt={x.name} fill priority sizes="(max-width: 1000px) 100vw, 60vw" />
        </div>
        <div className="preview-info">
          <Link href="/templates" className="back-link">
            <ArrowLeft size={18} /> Orqaga qaytish
          </Link>
          <div style={{ marginTop: 30 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
              <span className="badge">{x.category}</span>
              <span className="badge" style={{ background: "var(--ink)", color: "white" }}>{x.style}</span>
            </div>
            <h1 className="serif" style={{ fontSize: "clamp(2.2rem, 5vw, 3.5rem)", lineHeight: 1.1, marginBottom: 20 }}>
              {x.name}
            </h1>
            <p style={{ fontSize: "1.05rem", lineHeight: 1.6, color: "var(--muted)", marginBottom: 30 }}>
              {x.description}
            </p>

            <div style={{ borderTop: "1px solid var(--line)", borderBottom: "1px solid var(--line)", padding: "20px 0", marginBottom: 30 }}>
              <small style={{ display: "block", color: "var(--muted)", textTransform: "uppercase", letterSpacing: "0.1em", fontSize: "0.7rem", marginBottom: 4 }}>
                Dizayn narxi
              </small>
              <span style={{ fontSize: "1.8rem", fontWeight: 800, color: "var(--gold-dark)" }}>
                {formatPrice(x.price)}
              </span>
            </div>

            <h3 className="serif" style={{ fontSize: "1.3rem", marginBottom: 15 }}>Asosiy imkoniyatlar</h3>
            <div className="feature-chips" style={{ marginBottom: 35 }}>
              {x.features.map((f) => (
                <span className="feature-chip" key={f}>
                  <Check size={14} style={{ color: "var(--success)" }} /> {f}
                </span>
              ))}
            </div>

            <div style={{ display: "grid", gap: 12 }}>
              <Link className="btn btn-gold btn-block" style={{ padding: "16px" }} href={`/checkout/${x.slug}`}>
                Shu dizaynni tanlash
              </Link>
              <Link className="btn btn-light btn-block" style={{ padding: "14px" }} href={`/templates/${x.slug}/demo`}>
                Dizaynni to‘liq ko‘rish (Demo)
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
