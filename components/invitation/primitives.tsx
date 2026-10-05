"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Copy, MapPin, Music2, Pause, Send } from "lucide-react";
import { toast } from "sonner";
import type { VimoraOrder } from "@/lib/types";
import { displayNames } from "@/lib/invitation-view";

export function SafeImage({
  src,
  alt,
  className,
  fill,
  sizes,
  width,
  height,
  priority,
}: {
  src?: string;
  alt: string;
  className?: string;
  fill?: boolean;
  sizes?: string;
  width?: number;
  height?: number;
  priority?: boolean;
}) {
  const [failed, setFailed] = useState(false);
  if (!src || failed) {
    return <div className={`inv-img-fallback ${className || ""}`} role="img" aria-label={alt || "Rasm mavjud emas"} />;
  }
  return (
    <Image
      src={src}
      alt={alt}
      fill={fill}
      sizes={sizes}
      width={fill ? undefined : width}
      height={fill ? undefined : height}
      priority={priority}
      className={className}
      onError={() => setFailed(true)}
    />
  );
}

export function Countdown({ date, className }: { date: string; className?: string }) {
  const [time, setTime] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);

    const update = () => {
      if (!date) return;
      // Convert "2026-09-25" to a valid Date object across all browsers
      const targetStr = date.includes("T") ? date : `${date.replace(/-/g, "/")} 00:00:00`;
      const target = new Date(targetStr);
      const now = new Date();
      const diff = Math.max(0, target.getTime() - now.getTime());

      setTime({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((diff / (1000 * 60)) % 60),
        seconds: Math.floor((diff / 1000) % 60),
      });
    };

    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, [date]);

  if (!mounted) {
    return (
      <div className={className} aria-hidden="true">
        <Unit n={0} l="Kun" />
        <Unit n={0} l="Soat" />
        <Unit n={0} l="Daqiqa" />
        <Unit n={0} l="Soniya" />
      </div>
    );
  }

  return (
    <div className={className} aria-live="polite">
      <Unit n={time.days} l="Kun" />
      <Unit n={time.hours} l="Soat" />
      <Unit n={time.minutes} l="Daqiqa" />
      <Unit n={time.seconds} l="Soniya" />
    </div>
  );
}

function Unit({ n, l }: { n: number; l: string }) {
  return (
    <div className="inv-count-unit">
      <strong>{String(n).padStart(2, "0")}</strong>
      <span>{l}</span>
    </div>
  );
}

function remaining(date: string) {
  const stamp = date.includes("T") ? date : `${date}T00:00:00`;
  const diff = Math.max(0, new Date(stamp).getTime() - Date.now());
  return {
    days: Math.floor(diff / 86400000),
    hours: Math.floor(diff / 3600000) % 24,
    minutes: Math.floor(diff / 60000) % 60,
    seconds: Math.floor(diff / 1000) % 60,
  };
}

export function MusicControl({ enabled, url, className }: { enabled?: boolean; url?: string; className?: string }) {
  const [playing, setPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  useEffect(() => {
    if (!url) return;
    const node = new Audio(url);
    audioRef.current = node;
    return () => node.pause();
  }, [url]);
  if (!enabled) return null;
  return (
    <button
      type="button"
      className={className || "inv-music"}
      aria-label={playing ? "Musiqani to‘xtatish" : "Musiqani ijro etish"}
      onClick={() => {
        const audio = audioRef.current;
        if (audio) {
          if (playing) audio.pause();
          else void audio.play().catch(() => toast.info("Musiqa ijro etilmadi"));
        } else {
          toast.info(playing ? "Musiqa to‘xtatildi" : "Demo musiqa ijrosi boshlandi");
        }
        setPlaying((value) => !value);
      }}
    >
      {playing ? <Pause size={18} /> : <Music2 size={18} />}
    </button>
  );
}

export function MapButton({ href, className, children }: { href?: string; className?: string; children: React.ReactNode }) {
  if (!href) return null;
  return (
    <a className={className} target="_blank" rel="noreferrer" href={href}>
      <MapPin size={17} /> {children}
    </a>
  );
}

export function ShareBar({ order, className }: { order: VimoraOrder; className?: string }) {
  const names = displayNames(order);
  const [url, setUrl] = useState("");
  useEffect(() => setUrl(window.location.href), []);
  return (
    <div className={className}>
      <button
        type="button"
        className="inv-btn"
        onClick={() => {
          void navigator.clipboard.writeText(url || window.location.href);
          toast.success("Havola nusxalandi");
        }}
      >
        <Copy size={17} /> Nusxalash
      </button>
      <a
        className="inv-btn"
        target="_blank"
        rel="noreferrer"
        href={`https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(`${names} tantanasiga taklifnoma`)}`}
      >
        <Send size={17} /> Telegram
      </a>
      <a
        className="inv-btn inv-btn-accent"
        target="_blank"
        rel="noreferrer"
        href={`https://wa.me/?text=${encodeURIComponent(`${names} taklifnomasi ${url}`)}`}
      >
        WhatsApp
      </a>
    </div>
  );
}

export function RsvpForm({ slug, preview, className }: { slug?: string; preview?: boolean; className?: string }) {
  const [name, setName] = useState("");
  const [attendance, setAttendance] = useState("YES");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);
  async function submit() {
    if (name.length < 2) return toast.error("Ismingizni kiriting");
    if (preview || !slug) {
      setSent(true);
      toast.success("Demo: javob namoyishi saqlandi");
      return;
    }
    const res = await fetch("/api/rsvp", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ slug, guestName: name, attendance, message }),
    });
    if (res.ok) {
      setSent(true);
      toast.success("Javobingiz qabul qilindi");
    } else toast.error("Javob yuborilmadi");
  }
  if (sent) return <div className="inv-alert">Rahmat, {name}! Javobingiz mezbonlarga yetkazildi.</div>;
  return (
    <div className={className}>
      <label className="inv-field">
        <span>Ismingiz</span>
        <input value={name} onChange={(event) => setName(event.target.value)} autoComplete="name" />
      </label>
      <div className="inv-rsvp-options" role="group" aria-label="Ishtirok">
        {([
          ["YES", "Ha, qatnashaman"],
          ["NO", "Afsuski, yo‘q"],
          ["MAYBE", "Hali aniq emas"],
        ] as const).map(([value, label]) => (
          <button type="button" className={attendance === value ? "is-on" : ""} onClick={() => setAttendance(value)} key={value}>
            {label}
          </button>
        ))}
      </div>
      <label className="inv-field">
        <span>Tilak (ixtiyoriy)</span>
        <textarea value={message} onChange={(event) => setMessage(event.target.value)} rows={3} />
      </label>
      <button type="button" className="inv-btn inv-btn-accent inv-btn-block" onClick={() => void submit()}>
        Javobni yuborish
      </button>
    </div>
  );
}

export function InvitationGallery({
  images,
  variant,
  className,
}: {
  images: string[];
  variant: "masonry" | "strip" | "grid" | "scatter" | "frames" | "medallion";
  className?: string;
}) {
  return (
    <div className={`inv-gallery inv-gallery-${variant} ${className || ""}`}>
      {images.map((src, index) => (
        <figure key={`${src}-${index}`}>
          <SafeImage src={src} alt={`Xotira ${index + 1}`} fill sizes="(max-width:768px) 100vw, 50vw" />
        </figure>
      ))}
    </div>
  );
}
