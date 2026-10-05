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

export function TraditionalUzbek({ order, templateImage, preview, eyebrow, quote }: DesignProps) {
  const hero = heroImage(order, templateImage);
  const { groom, bride, isCouple } = splitNames(order);

  return (
    <main className="inv-root inv-uz">
      <MusicControl enabled={order.settings?.music} url={order.musicUrl} />
      <div className="inv-uz-frame">
        <header className="inv-uz-hero">
          <figure className="inv-uz-hero-img">
            <SafeImage src={hero} alt="" fill priority sizes="100vw" />
          </figure>
          <div className="inv-uz-hero-copy">
            <small>{eyebrow || "MILLIY TANTANA"}</small>
            <div className="inv-uz-cartouche inv-rise">
              <div className="inv-uz-split">
                <h1>{groom}</h1>
                {isCouple && bride ? (
                  <>
                    <b>&</b>
                    <h1>{bride}</h1>
                  </>
                ) : null}
              </div>
            </div>
            <div className="inv-uz-sep" />
          </div>
        </header>

        <section className="inv-uz-body">
          <p>{defaultStory(order)}</p>
          {quote && <p style={{ color: "#6e2c32", fontWeight: 600, marginTop: 24 }}>{quote}</p>}
        </section>

        {showVenue(order) && (
          <section className="inv-uz-body">
            <div className="inv-uz-event">
              {order.eventDate && (
                <div>
                  <span>SANA</span>
                  <strong>{prettyDate(order.eventDate)}</strong>
                </div>
              )}
              {order.eventTime && (
                <div>
                  <span>VAQT</span>
                  <strong>{order.eventTime}</strong>
                </div>
              )}
              {order.venueName && (
                <div>
                  <span>MANZIL</span>
                  <strong>{order.venueName}</strong>
                </div>
              )}
              {order.venueAddress && (
                <div>
                  <span>JOY</span>
                  <strong>{order.venueAddress}</strong>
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
          <section style={{ padding: "20px 0 50px" }}>
            <Countdown date={order.eventDate} className="inv-count" />
          </section>
        )}

        {showGallery(order) && (
          <section className="inv-uz-gallery">
            <InvitationGallery images={galleryUrls(order)} variant="frames" />
          </section>
        )}

        {showRsvp(order, preview) && (
          <section className="inv-uz-body" style={{ background: "rgba(110,44,50,0.03)", padding: "40px 20px" }}>
            <h2 style={{ fontSize: "1.8rem", marginBottom: 18 }}>Ishtirokingizni tasdiqlang</h2>
            <RsvpForm slug={order.invitationSlug} preview={preview} />
          </section>
        )}

        <section className="inv-uz-body">
          <ShareBar order={order} className="inv-share" />
        </section>

        <footer className="inv-footer">
          <Logo />
          <p>VIMORA · Milliy Taklifnoma</p>
        </footer>
      </div>
    </main>
  );
}
