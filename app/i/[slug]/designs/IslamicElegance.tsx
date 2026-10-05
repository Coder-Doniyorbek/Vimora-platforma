"use client";

import { Logo } from "@/components/logo";
import {
  Countdown,
  InvitationGallery,
  MapButton,
  MusicControl,
  RsvpForm,
  SafeImage,
  ShareBar,
} from "@/components/invitation/primitives";
import type { DesignProps } from "@/lib/invitation-view";
import {
  defaultStory,
  galleryUrls,
  heroImage,
  mapHref,
  prettyDate,
  showCountdown,
  showGallery,
  showMap,
  showRsvp,
  showVenue,
  splitNames,
} from "@/lib/invitation-view";

export function IslamicElegance({ order, templateImage, preview, eyebrow, quote }: DesignProps) {
  const hero = heroImage(order, templateImage);
  const { groom, bride, isCouple } = splitNames(order);

  return (
    <main className="inv-root inv-isl">
      <div className="inv-isl-band" />
      <MusicControl enabled={order.settings?.music} url={order.musicUrl} />

      <header className="inv-isl-hero">
        <figure className="inv-isl-hero-img">
          <SafeImage src={hero} alt="" fill priority sizes="100vw" />
        </figure>
        <div className="inv-isl-medal inv-rise">
          <small>{eyebrow || "BISMILLAHIR ROHMANIR ROHIYM"}</small>
          <h1>
            {groom}
            {isCouple && bride ? <><br/>& {bride}</> : null}
          </h1>
        </div>
      </header>

      <section className="inv-isl-center">
        <div className="inv-isl-diamond">
          <span>{order.eventDate ? prettyDate(order.eventDate).split(",")[0] : "Sana"}</span>
        </div>
        <p style={{ marginTop: 40, fontSize: "1.1rem", lineHeight: 1.8 }}>{defaultStory(order)}</p>
        {quote && <blockquote style={{ marginTop: 30, color: "#1f4a4a", fontStyle: "italic" }}>{quote}</blockquote>}
      </section>

      {showVenue(order) && (
        <section className="inv-isl-center" style={{ paddingTop: 0 }}>
          <div className="inv-isl-event">
            {order.eventTime && (
              <div>
                <small style={{ display: "block", color: "#c9b27a", letterSpacing: "0.1em" }}>VAQT</small>
                <strong style={{ fontSize: "1.2rem" }}>{order.eventTime}</strong>
              </div>
            )}
            {order.venueName && (
              <div>
                <small style={{ display: "block", color: "#c9b27a", letterSpacing: "0.1em" }}>MANZIL</small>
                <strong style={{ fontSize: "1.2rem" }}>{order.venueName}</strong>
                {order.venueAddress && <p style={{ fontSize: "0.9rem", marginTop: 4 }}>{order.venueAddress}</p>}
              </div>
            )}
          </div>
          {showMap(order) && (
            <MapButton href={mapHref(order)} className="inv-btn inv-btn-accent">
              Xaritada ochish
            </MapButton>
          )}
        </section>
      )}

      {showCountdown(order) && (
        <section className="inv-isl-center" style={{ background: "rgba(31,74,74,0.03)" }}>
          <h2 style={{ fontSize: "0.9rem", letterSpacing: "0.2em", marginBottom: 30 }}>MUBORAK KUNGAGCHA</h2>
          <Countdown date={order.eventDate} className="inv-count" />
        </section>
      )}

      {showGallery(order) && (
        <section style={{ padding: "60px 20px" }}>
          <InvitationGallery images={galleryUrls(order)} variant="medallion" />
        </section>
      )}

      {showRsvp(order, preview) && (
        <section className="inv-isl-rsvp">
          <div style={{ textAlign: "center", marginBottom: 30 }}>
            <h2 style={{ fontSize: "1.8rem" }}>Ishtirokingizni tasdiqlang</h2>
          </div>
          <RsvpForm slug={order.invitationSlug} preview={preview} />
        </section>
      )}

      <section className="inv-isl-center">
        <ShareBar order={order} className="inv-share" />
      </section>

      <footer className="inv-footer">
        <Logo />
        <p>VIMORA · Islamic Elegance</p>
      </footer>
      <div className="inv-isl-band" style={{ transform: "rotate(180deg)" }} />
    </main>
  );
}
