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
  displayNames,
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

export function FloralRomance({ order, templateImage, preview, eyebrow }: DesignProps) {
  const hero = heroImage(order, templateImage);
  const { groom, bride, isCouple } = splitNames(order);

  return (
    <main className="inv-root inv-floral">
      <MusicControl enabled={order.settings?.music} url={order.musicUrl} />
      <header className="inv-floral-hero">
        <figure>
          <SafeImage src={hero} alt="" fill priority sizes="100vw" />
        </figure>
        <div className="inv-floral-card inv-rise">
          <div className="inv-floral-petals" />
          <small>{eyebrow || "GULLAR VA MUHABBAT"}</small>
          <h1>
            {groom}
            {isCouple && bride ? <><br />& {bride}</> : null}
          </h1>
          <p>{prettyDate(order.eventDate)}</p>
        </div>
      </header>

      <section className="inv-floral-story">
        <h2>Aziz mehmonimiz</h2>
        <p>{defaultStory(order)}</p>
      </section>

      {showVenue(order) && (
        <section className="inv-floral-event">
          <div className="inv-floral-date">
            <div>
              <strong style={{ display: "block", fontSize: "1.4rem" }}>{prettyDate(order.eventDate)}</strong>
              <span style={{ fontSize: "0.9rem", opacity: 0.8 }}>{order.eventTime}</span>
            </div>
          </div>
          <div style={{ marginTop: 24 }}>
            <h3 style={{ fontSize: "1.6rem", marginBottom: 8 }}>{order.venueName}</h3>
            <p>{order.venueAddress}</p>
            {showMap(order) && (
              <MapButton href={mapHref(order)} className="inv-btn inv-btn-accent">
                Xaritada ochish
              </MapButton>
            )}
          </div>
        </section>
      )}

      {showCountdown(order) && (
        <section style={{ padding: "0 20px 60px" }}>
          <Countdown date={order.eventDate} className="inv-count" />
        </section>
      )}

      {showGallery(order) && (
        <section className="inv-floral-gallery">
          <InvitationGallery images={galleryUrls(order)} variant="scatter" />
        </section>
      )}

      {showRsvp(order, preview) && (
        <section className="inv-floral-rsvp">
          <h2 style={{ fontFamily: "var(--inv-script)", fontSize: "2.8rem", textAlign: "center", marginBottom: 20 }}>
            Javobingizni kutamiz
          </h2>
          <RsvpForm slug={order.invitationSlug} preview={preview} />
        </section>
      )}

      <section className="inv-floral-rsvp">
        <ShareBar order={order} className="inv-share" />
      </section>

      <footer className="inv-footer">
        <Logo />
        <p>VIMORA · Floral Romance</p>
      </footer>
    </main>
  );
}
