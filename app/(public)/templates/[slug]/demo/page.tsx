import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { getTemplateBySlug } from "@/lib/store";
import { demoProfile } from "@/lib/template-demo-profiles";
import { orderFromDemo } from "@/lib/invitation-view";
import { InvitationPage } from "@/app/i/[slug]/invitation";

export const dynamic = "force-dynamic";

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const t = getTemplateBySlug(slug);
  if (!t || t.status === "INACTIVE") notFound();

  const p = demoProfile(slug);
  const order = orderFromDemo(t, p);

  return (
    <div className="demo-view">
      <div className="demo-toolbar">
        <Link href="/templates" className="demo-btn-back">
          <ArrowLeft size={18} /> Orqaga
        </Link>
        <Link href={`/checkout/${slug}`} className="demo-btn-choose">
          Shu dizaynni tanlash
        </Link>
      </div>

      <InvitationPage order={order} preview={true} templateSlug={t.slug} templateImage={t.image} />

      <style>{`
        .demo-view {
          position: relative;
        }
        .demo-toolbar {
          position: fixed;
          top: 20px;
          left: 50%;
          transform: translateX(-50%);
          z-index: 9999;
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 8px;
          background: #ffffff;
          border-radius: 100px;
          box-shadow: 0 10px 40px rgba(0,0,0,0.15);
          border: 1px solid rgba(0,0,0,0.1);
          white-space: nowrap;
        }
        .demo-btn-back, .demo-btn-choose {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          height: 44px;
          padding: 0 24px;
          border-radius: 100px;
          font-weight: 700;
          font-size: 0.9rem;
          text-decoration: none;
          transition: all 0.2s;
        }
        .demo-btn-back {
          background: #f1f3f1;
          color: #18201d;
        }
        .demo-btn-back:hover {
          background: #e2e5e2;
        }
        .demo-btn-choose {
          background: #74542d;
          color: #ffffff;
        }
        .demo-btn-choose:hover {
          background: #5d4324;
          transform: translateY(-1px);
        }
        @media (max-width: 600px) {
          .demo-toolbar {
            width: calc(100% - 32px);
            justify-content: space-between;
          }
          .demo-btn-back, .demo-btn-choose {
            flex: 1;
            padding: 0 12px;
            justify-content: center;
            font-size: 0.8rem;
          }
        }
      `}</style>
    </div>
  );
}
