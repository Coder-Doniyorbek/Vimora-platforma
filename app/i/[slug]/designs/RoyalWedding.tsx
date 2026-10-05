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

export function RoyalWedding({ order, templateImage, preview, eyebrow, quote }: DesignProps) {
  const hero = heroImage(order, templateImage);
  const { groom, bride, isCouple } = splitNames(order);

  return (
    <main className="inv-root inv-royal">
      <MusicControl enabled={order.settings?.music} url={order.musicUrl} />
      <header className="inv-royal-hero">
        <div className="inv-royal-copy inv-rise">
          <small>{eyebrow || "QIROLLIK TANTANASI"}</small>
          <div className="inv-royal-rule" />
          <h1>
            {groom}
            {isCouple && bride ? <span>& {bride}</span> : null}
          </h1>
          {order.eventDate && <p>{prettyDate(order.eventDate)} · {order.eventTime}</p>}
        </div>
        <figure>
          <SafeImage src={hero} alt="" fill priority sizes="(max-width:900px) 100vw, 55vw" />
          <div className="inv-royal-veil" />
        </figure>
      </header>
      <section className="inv-royal-story">
        <h2>Yangi saltanat</h2>
        <div>
          <p>{defaultStory(order)}</p>
          {quote && <p style={{ color: "#c9a15b", fontStyle: "italic", marginTop: 24 }}>{quote}</p>}
        </div>
      </section>
      {showCountdown(order) && (
        <section className="inv-royal-count">
          <h2>Qolgan vaqt</h2>
          <Countdown date={order.eventDate} className="inv-count" />
        </section>
      )}
      {showVenue(order) && (
        <ul className="inv-royal-event">
          {order.eventDate && <li><span>SANA</span><strong>{prettyDate(order.eventDate)}</strong></li>}
          {order.eventTime && <li><span>VAQT</span><strong>{order.eventTime}</strong></li>}
          {order.venueName && <li><span>SAROY</span><strong>{order.venueName}</strong></li>}
          {order.venueAddress && <li><span>MANZIL</span><strong>{order.venueAddress}</strong></li>}
          {showMap(order) && (
            <li>
              <span>XARITA</span>
              <MapButton href={mapHref(order)} className="inv-btn">Xaritada ochish</MapButton>
            </li>
          )}
        </ul>
      )}
      {showGallery(order) && <InvitationGallery images={galleryUrls(order)} variant="strip" className="inv-royal-gallery" />}
      {showRsvp(order, preview) && (
        <section className="inv-royal-rsvp">
          <h2>Ishtirokni tasdiqlang</h2>
          <RsvpForm slug={order.invitationSlug} preview={preview} />
        </section>
      )}
      <section className="inv-royal-rsvp">
        <h2>Mehmonlarimizga</h2>
        <ShareBar order={order} className="inv-share" />
      </section>
      <footer className="inv-footer">
        <Logo />
        <p>VIMORA · Royal Wedding</p>
      </footer>
    </main>
  );
}
