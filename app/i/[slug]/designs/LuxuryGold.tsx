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

export function LuxuryGold({ order, templateImage, preview, eyebrow, quote }: DesignProps) {
  const hero = heroImage(order, templateImage);
  const { groom, bride, isCouple } = splitNames(order);

  return (
    <main className="inv-root inv-luxury">
      <MusicControl enabled={order.settings?.music} url={order.musicUrl} />
      <header className="inv-luxury-hero">
        <figure>
          <SafeImage src={hero} alt="" fill priority sizes="100vw" />
        </figure>
        <div className="inv-luxury-hero-copy inv-rise">
          <small>{eyebrow || "SIZNI TANTANAMIZGA TAKLIF QILAMIZ"}</small>
          <h1>
            {groom}
            {isCouple && bride ? <em>& {bride}</em> : null}
          </h1>
        </div>
      </header>
      {(order.eventDate || order.eventTime) && (
        <div className="inv-luxury-band inv-rise-2">
          {order.eventDate && <span>{prettyDate(order.eventDate)}</span>}
          {order.eventTime && <span>{order.eventTime}</span>}
        </div>
      )}
      <section className="inv-luxury-story">
        <div className="inv-luxury-line" />
        <h2>Aziz mehmonimiz</h2>
        <p>{defaultStory(order)}</p>
        {quote && <p className="inv-luxury-quote">{quote}</p>}
        {showCountdown(order) && <Countdown date={order.eventDate} className="inv-count" />}
      </section>
      {showVenue(order) && (
        <section className="inv-luxury-event">
          <figure>
            <SafeImage src={galleryUrls(order)[1] || hero} alt={order.venueName || "Manzil"} fill sizes="50vw" />
          </figure>
          <article>
            <h2>Tantana manzili</h2>
            {order.eventDate && (
              <dl>
                <dt>Sana</dt>
                <dd>{prettyDate(order.eventDate)}</dd>
              </dl>
            )}
            {order.eventTime && (
              <dl>
                <dt>Vaqt</dt>
                <dd>{order.eventTime}</dd>
              </dl>
            )}
            {order.venueName && (
              <dl>
                <dt>Manzil</dt>
                <dd>{order.venueName}</dd>
                {order.venueAddress && <dd>{order.venueAddress}</dd>}
              </dl>
            )}
            {showMap(order) && (
              <MapButton href={mapHref(order)} className="inv-btn inv-btn-accent">
                Xaritada ochish
              </MapButton>
            )}
          </article>
        </section>
      )}
      {showGallery(order) && (
        <section className="inv-luxury-gallery">
          <h2 className="inv-serif" style={{ textAlign: "center", fontSize: "2.6rem" }}>Galereya</h2>
          <InvitationGallery images={galleryUrls(order)} variant="masonry" />
        </section>
      )}
      {showRsvp(order, preview) && (
        <section className="inv-luxury-rsvp">
          <div className="inv-box">
            <h2>Ishtirokingizni tasdiqlang</h2>
            <p>Javobingizni {prettyDate(order.eventDate) || "tadbir"}gacha yuboring.</p>
            <RsvpForm slug={order.invitationSlug} preview={preview} />
          </div>
        </section>
      )}
      <section className="inv-luxury-close">
        <h2>Sizni kutamiz</h2>
        <p>Ushbu taklifnomani yaqinlaringiz bilan ulashing.</p>
        <ShareBar order={order} className="inv-share" />
      </section>
      <footer className="inv-footer">
        <Logo />
        <p>VIMORA bilan mehr ila yaratilgan</p>
      </footer>
    </main>
  );
}
