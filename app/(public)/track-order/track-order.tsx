"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { Copy, ExternalLink, Send } from "lucide-react";
import { toast } from "sonner";
import type { VimoraOrder } from "@/lib/types";
import type { Dict } from "@/lib/i18n";

async function loadOrder(id: string, phone: string, token: string) {
  const query = new URLSearchParams({ id, phone, token });
  const response = await fetch(`/api/orders/track?${query}`);
  const data = await response.json();
  return { response, data };
}

export function TrackOrder({ t }: { t: Dict["track"] }) {
  const params = useSearchParams();
  const initialId = params.get("id") || "";
  const initialToken = params.get("token") || "";
  const [id, setId] = useState(initialId);
  const [phone, setPhone] = useState("");
  const [order, setOrder] = useState<VimoraOrder | null>(null);
  const [error, setError] = useState("");

  async function search(token = "", orderId = id, customerPhone = phone) {
    const { response, data } = await loadOrder(orderId, customerPhone, token);
    if (response.ok) {
      setError("");
      setOrder(data.order);
    } else {
      setOrder(null);
      setError(data.message);
    }
  }

  useEffect(() => {
    if (!initialId || !initialToken) return;
    void loadOrder(initialId, "", initialToken).then(({ response, data }) => {
      if (response.ok) setOrder(data.order);
      else setError(data.message);
    });
  }, [initialId, initialToken]);

  return <section className="section-sm"><div className="container" style={{maxWidth:700}}><div className="form-panel" style={{minHeight:0}}><div className="field-grid"><label className="field"><span className="label">Buyurtma raqami</span><input className="input" value={id} onChange={event=>setId(event.target.value)} placeholder="MIV-260811-001"/></label><label className="field"><span className="label">Telefon raqamingiz</span><input className="input" value={phone} onChange={event=>setPhone(event.target.value)} placeholder="90 123 45 67"/></label></div><button className="btn btn-block" onClick={()=>search()}>Holatni tekshirish</button>{error&&<p className="error">{error}</p>}</div>{order&&<div className="form-panel" style={{minHeight:0,marginTop:22}}><div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}><div><span className="eyebrow">{order.id}</span><h2 style={{marginTop:8}}>{t.statuses[order.status] || order.status}</h2></div><span className={`status status-${order.status}`}>{order.status}</span></div><Review k="Dizayn" v={order.templateName}/><Review k="Tadbir sanasi" v={order.eventDate}/><Review k="To‘lov" v={order.paymentStatus}/>{order.invitationSlug&&<div style={{marginTop:25}}><Link className="btn btn-gold btn-block" href={`/i/${order.invitationSlug}`}><ExternalLink size={17}/> Taklifnomamni ochish</Link><div style={{display:"flex",gap:10,marginTop:10}}><button className="btn btn-light" style={{flex:1}} onClick={()=>{navigator.clipboard.writeText(`${location.origin}/i/${order.invitationSlug}`);toast.success("Havola nusxalandi")}}><Copy size={16}/> Nusxalash</button><a className="btn btn-light" style={{flex:1}} target="_blank" href={`https://t.me/share/url?url=${encodeURIComponent(`${typeof location!=="undefined"?location.origin:""}/i/${order.invitationSlug}`)}`}><Send size={16}/> Telegram</a></div></div>}</div>}</div></section>;
}

function Review({ k, v }: { k: string; v: string }) {
  return <div className="summary-line" style={{borderBottom:"1px solid var(--line)",padding:"14px 0"}}><span>{k}</span><strong>{v}</strong></div>;
}
