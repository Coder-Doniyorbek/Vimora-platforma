"use client";

import { Logo } from "@/components/logo";
import {
  Countdown,
  InvitationGallery,
  MapButton,
  MusicControl,
  RsvpForm,
  ShareBar,
} from "@/components/invitation/primitives";
import type { DesignProps } from "@/lib/invitation-view";
import {
  defaultStory,
  displayNames,
  galleryUrls,
  mapHref,
  prettyDate,
  showCountdown,
  showGallery,
  showMap,
  showRsvp,
  showVenue,
  splitNames,
} from "@/lib/invitation-view";

export function MinimalWhite({ order, preview, eyebrow }: DesignProps) {
  const { groom, bride, isCouple } = splitNames(order);

  return (
    <main className="inv-root inv-min">
      <MusicControl enabled={order.settings?.music} url={order.musicUrl} />
      <header className="inv-min-hero inv-rise">
        <small>{eyebrow || "NIKOH"}</small>
        <h1>
          {groom}
          {isCouple && bride ? <> & {bride}</> : null}
        </h1>
        <p>{defaultStory(order)}</p>
      </header>
      {showVenue(order) && (
        <div className="inv-min-date">
          {order.eventDate && <div><span>Sana</span>{prettyDate(order.eventDate)}</div>}
          {order.eventTime && <div><span>Vaqt</span>{order.eventTime}</div>}
          {order.venueName && <div><span>Joy</span>{order.venueName}</div>}
        </div>
      )}
      {order.venueAddress && (
        <section className="inv-min-story">
          <p>{order.venueAddress}</p>
          {showMap(order) && <p style={{ marginTop: 24 }}><MapButton href={mapHref(order)} className="inv-btn">Xarita</MapButton></p>}
        </section>
      )}
      {showCountdown(order) && <Countdown date={order.eventDate} className="inv-count" />}
      {showGallery(order) && (
        <section className="inv-min-gallery">
          <InvitationGallery images={galleryUrls(order)} variant="grid" />
        </section>
      )}
      {showRsvp(order, preview) && (
        <section className="inv-min-rsvp">
          <h2 style={{ fontWeight: 300, fontSize: "1.6rem" }}>Javob</h2>
          <RsvpForm slug={order.invitationSlug} preview={preview} />
        </section>
      )}
      <section className="inv-min-rsvp">
        <ShareBar order={order} className="inv-share" />
      </section>
      <footer className="inv-footer">
        <Logo />
      </footer>
    </main>
  );
}
