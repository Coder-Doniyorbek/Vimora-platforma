import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { orderStore, getTemplates } from "@/lib/store";
import { InvitationPage } from "./invitation";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const o = orderStore.find((x) => x.invitationSlug === slug);
  if (!o) return { title: "Taklifnoma topilmadi" };
  const names = o.celebrantName || `${o.groomName} & ${o.brideName}`;
  return {
    title: `${names} — ${o.eventType} taklifnomasi`,
    description: `Sizni ${names}ning tantanasiga taklif qilamiz.`,
    openGraph: { title: `${names} — Taklifnoma`, description: `${o.eventDate} · ${o.venueName}`, type: "website" },
  };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const o = orderStore.find((x) => x.invitationSlug === slug && ["READY", "DELIVERED", "COMPLETED"].includes(x.status));
  if (!o) notFound();

  const templates = getTemplates();
  const template = templates.find((t) => t.id === o.templateId);

  return <InvitationPage order={o} templateSlug={template?.slug} templateImage={template?.image} />;
}

